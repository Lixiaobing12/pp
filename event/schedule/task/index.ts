import { getClient } from "../../lib/client";
import { getDb } from "../../lib/db";
import { formatEther, type Abi, type AbiEvent, type Hash } from "viem";
import dayjs from "dayjs";
import { EventType, abiMap, addressMap, tableMap } from "../type";
import timezone from "dayjs/plugin/timezone";
import utc from "dayjs/plugin/utc";

dayjs.extend(utc);
dayjs.extend(timezone);

async function createEventFilter(
  eventType: EventType,
  fromBlock: bigint,
  toBlock: bigint
): Promise<Record<EventType, any[]>> {
  const client = await getClient();
  const abi = abiMap[eventType];
  const address = addressMap[eventType] as `0x${string}`;
  const eventName = eventType as keyof typeof EventType;

  const logs = await client
    .getLogs({
      address,
      fromBlock,
      toBlock,
      event: abi.find(
        (v: AbiEvent) => v.name === eventName && v.type === "event"
      ),
    })
    .catch((err) => {
      console.error("rpc error: getFilterLogs");
      return Promise.reject("");
    });

  const result = {} as Record<EventType, any[]>;
  result[eventType] = logs;
  return result;
}

async function getBlockTime(blockNumber: bigint) {
  const client = await getClient();
  const block = await client
    .getBlock({
      blockNumber,
    })
    .catch((e) => {
      console.error(e);
      return { timestamp: dayjs().unix() };
    });

  return dayjs
    .unix(Number(block.timestamp.toString()))
    .tz("Asia/Shanghai")
    .format("YYYY-MM-DD HH:mm:ss");
}

function initDate() {
  const now = dayjs().tz("Asia/Shanghai").format("YYYY-MM-DD HH:mm:ss");
  return {
    created_at: now,
    updated_at: now,
  };
}
export async function cloumn(type: keyof typeof EventType, data: any[]) {
  let result: {
    args: any[];
    ConflictCloumn: string;
  } = {
    args: [],
    ConflictCloumn: "",
  };
  switch (type) {
    case EventType.Bind: {
      for (let v of data) {
        let time = await getBlockTime(v.blockNumber);
        result.args.push({
          user_addr: v.args.user,
          parent_addr: v.args.inviter,
          tx_id: v.transactionHash,
          block_number: v.blockNumber.toString(),
          bind_at: time,
        });
      }
      result.ConflictCloumn = "tx_id";
      break;
    }
    case EventType.PresaleReward: {
      for (let v of data) {
        let time = await getBlockTime(v.blockNumber);
        result.args.push({
          user_addr: v.args.user,
          inviter_addr: v.args.inviter,
          quantity: v.args.quantity.toString(),
          tx_id: v.transactionHash,
          total_reward: formatEther(v.args.amount),
          level: v.args.level.toString(),
          block_number: v.blockNumber.toString(),
          reward_at: time,
          ...initDate(),
        });
      }
      result.ConflictCloumn = "tx_id";
      break;
    }
    case EventType.PresalePurchased: {
      for (let v of data) {
        let time = await getBlockTime(v.blockNumber);
        result.args.push({
          user_addr: v.args.user,
          tx_id: v.transactionHash,
          pid: v.args.packageId.toString(),
          quantity: v.args.quantity.toString(),
          price: formatEther(v.args.price),
          reward: formatEther(v.args.reward),
          token_type: v.args.tokenType.toString(),
          purchased_at: time,
          block_number: v.blockNumber.toString(),
        });
      }
      result.ConflictCloumn = "tx_id";
      break;
    }
    case EventType.SwapExecuted: {
      for (let v of data) {
        let time = await getBlockTime(v.blockNumber);
        result.args.push({
          user_addr: v.args.user,
          tx_id: v.transactionHash,
          swap_at: time,
          input_token: v.args.inputToken,
          output_token: v.args.outputToken,
          input_amount: formatEther(v.args.inputAmount),
          output_amount: formatEther(v.args.outputAmount),
          price: formatEther(v.args.price),
          ...initDate(),
        });
      }
      result.ConflictCloumn = "tx_id";
      break;
    }
    case EventType.Stake: {
      for (let v of data) {
        let time = await getBlockTime(v.blockNumber);
        result.args.push({
          user_addr: v.args.user,
          stake_tx_id: v.transactionHash,
          stake_at: time,
          on_chain: 1,
          stake_type: v.args.stakeType.toString(),
          stake_id: v.args.stakeId.toString(),
          stake_amount: formatEther(v.args.amount),
          expected_unstake_at: dayjs
            .unix(String(v.args.deadline))
            .tz("Asia/Shanghai")
            .format("YYYY-MM-DD HH:mm:ss"),
          ...initDate(),
        });
      }
      result.ConflictCloumn = "stake_tx_id";
      break;
    }
    case EventType.UnStake: {
      for (let v of data) {
        let time = await getBlockTime(v.blockNumber);
        result.args.push({
          tx_id: v.transactionHash,
          stake_id: v.args.stakeId.toString(),
          unstake_at: time,
          ...initDate(),
        });
      }
      result.ConflictCloumn = "tx_id";
      break;
    }
  }
  return result;
}
async function scan(startBlock: number, endBlock: number): Promise<boolean> {
  console.log("from-to: ", startBlock, endBlock);
  const db = getDb();
  const tasks: any[] = [];
  Object.values(EventType).forEach(async (key) => {
    tasks.push(
      new Promise(async (resolve, reject) => {
        const eventType = EventType[key];
        const logs = await createEventFilter(
          eventType,
          BigInt(startBlock),
          BigInt(endBlock)
        ).catch(reject);
        if (logs) {
          const key = Object.keys(logs)[0]! as EventType;
          const log = logs[key];
          const result = await cloumn(key, log);
          if (result.args.length) {
            for (const arg of result.args) {
              const insertValueNamesRaw = `(${Object.keys(arg).join(", ")})`;
              const insertValues = [...Object.values(arg)];
              const insertValuesWrapped = [
                ...insertValues.map((value) => db.raw(`'${value}'`)),
              ];

              const whereNotExistsQuery = db
                .select(...insertValuesWrapped)
                .whereNotExists(function () {
                  this.select(1)
                    .from(tableMap[key])
                    .where(result.ConflictCloumn, arg[result.ConflictCloumn]);
                })
                .toSQL();
              await db
                .table(tableMap[key])
                .insert(
                  db.raw(
                    `${insertValueNamesRaw} ${whereNotExistsQuery.sql}`,
                    whereNotExistsQuery.bindings
                  )
                );
            }
          }
        }
        resolve(null);
      })
    );
  });
  await Promise.all(tasks).catch((err) => false);
  return true;
}

export async function start() {
  try {
    const db = getDb();
    console.log("db connected");
    const client = await getClient();
    console.log("client connected");

    const row = await db
      .table("base_info")
      .first()
      .catch((err) => {
        console.error(err);
        return null;
      });
    const latestBlock = await client.getBlockNumber().catch((err) => {
      console.error(err);
      return null;
    });
    if (row && latestBlock) {
      const step = Number(process.env.SCAN_STEP);

      let from = 0;
      let to = 0;

      const black1 = row.current;

      const block2 = black1 + step;

      const block3 = Number(latestBlock.toString());

      if (block3 < block2) {
        from = block3 - step;
        to = block3;
      } else {
        from = black1;
        to = block2;
      }
      const result = await scan(from, to);
      if (result) {
        await db("base_info").update({ current: to });
      }
    }
  } catch (err) {
    console.error(err);
  }
}
