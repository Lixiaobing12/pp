import inviteabi from '../utils/abis/invite.json';
import presaleabi from '../utils/abis/presale.json';
import mainerAbi from '../utils/abis/mainer.json'


export enum EventType {
  Bind = "Bind",
  PresaleReward = "PresaleReward",
  PresalePurchased = "PresalePurchased",
  SwapExecuted = "SwapExecuted",
  Stake = "Stake",
  UnStake = "UnStake"
}

export const addressMap: Record<EventType, string> = {
  [EventType.Bind]: process.env.INVITE!,
  [EventType.PresaleReward]: process.env.PRESALE!,
  [EventType.PresalePurchased]: process.env.PRESALE!,
  [EventType.SwapExecuted]: process.env.MAINER!,
  [EventType.Stake]: process.env.MAINER!,
  [EventType.UnStake]: process.env.MAINER!,
};

export const abiMap: Record<EventType, any> = {
  [EventType.Bind]: inviteabi,
  [EventType.PresaleReward]: presaleabi,
  [EventType.PresalePurchased]: presaleabi,
  [EventType.SwapExecuted]: mainerAbi,
  [EventType.Stake]: mainerAbi,
  [EventType.UnStake]: mainerAbi,
};

export const tableMap: Record<EventType, string> = {
  [EventType.Bind]: "poseidon_bind",
  [EventType.PresaleReward]: 'poseidon_presale_reward',
  [EventType.PresalePurchased]: "poseidon_presale_purchased",
  [EventType.SwapExecuted]: "poseidon_swap_order",
  [EventType.Stake]: "poseidon_stake_order",
  [EventType.UnStake]: "poseidon_unstake_order",
};
