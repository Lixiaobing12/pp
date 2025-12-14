import type { PublicClient } from "viem";
import { getClient } from "../lib/client";
import { getDb } from "../lib/db";
import { cloumn } from "./task";
import { abiMap, addressMap, EventType, tableMap } from "./type";

async function createListen(eventType: EventType, client: PublicClient) {
  const db = getDb();
  const abi = abiMap[eventType];
  const address = addressMap[eventType] as `0x${string}`;
  const unwatch = client.watchContractEvent({
    address,
    abi,
    eventName: eventType,
    onLogs: async (logs) => {
      try {
        const result = await cloumn(eventType, logs);
        if (result.args.length) {
          await db(tableMap[eventType])
            .insert(result.args)
            .onConflict(result.ConflictCloumn)
            .ignore();
        }
      } catch (e) {
        console.error(e);
      }
    },
  });
}

export async function listen() {
  const client = await getClient();
  console.log("Listening to events...");
  for (const eventType of Object.values(EventType)) {
    createListen(eventType, client);
  }
}
