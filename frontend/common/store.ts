import { atom } from "jotai";
import { atomWithStorage } from "jotai/utils";

export enum StakeType {
  Contract = "0",
  Bond = "1",
  Option = "2",
}

export type StakeCommonInfo = {
  fUSTRewardRate: number;
  lockedDays: number;
  open: boolean;
  pOSRewardRate: number;
  stakeType: StakeType;
  totalStakeValue: number;
  minStakeAmount: number;
};

export type StakeTypeItemInfo = {
  todayActive?: boolean;
  path?: string;
  label: string;
};
export const stakeTypeItemStoreAtom = atomWithStorage<StakeCommonInfo[]>(
  "stakeTypeItemStore",
  []
);

export const lastActiveStakeTypeStoreAtom = atom<StakeType>(StakeType.Contract);

export const stakeTypeRecordStoreAtom = atomWithStorage<
  Record<StakeType, StakeTypeItemInfo>
>("stakeTypeRecordStore", {
  [StakeType.Contract]: {
    label: "體驗倉",
    path: "/pools",
    todayActive: true,
  },
  [StakeType.Bond]: {
    label: "期權一倉",
    path: "/stake",
    todayActive: false,
  },
  [StakeType.Option]: {
    label: "期權二倉",
    path: "/portfolio",
    todayActive: false,
  },
});

export type OrdersType = {
  ID: number;
  CreatedAt: string;
  UpdatedAt: string;
  stakeType: StakeType;
  stakeId: string;
  userAddr: string;
  stakeAmount: number;
  stakeAt: string;
  expectedUnstakeAt: string;
  extraUnstakeAt: null | string;
  stakeTxId: string;
  unstakeTxId: string;
  onChain: boolean;
  status: string;
  remark: string;
  outputFustAmount: number;
  outputPosAmount: number;
};

export const ordersStoreAtom = atom<OrdersType[]>([]);
