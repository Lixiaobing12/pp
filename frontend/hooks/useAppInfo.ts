import { atom, useAtom } from "jotai";

interface UserInfo {
    ID: number;
    CreatedAt: string; // ISO 8601 date string
    UpdatedAt: string; // ISO 8601 date string
    identity: string;
    userCode: string;
    userAddr: string; // Ethereum address
    parentAddr: string; // Ethereum address
    level: number;
    nickname: string;
    avatar: string;
    directCount: number;
    teamCount: number;
    selfhash: number;
    teamhash: number;
    fustTotalReward: number;
    fustPendingReward: number;
    fustStakeReward: number;
    fustTrendReward: number;
    fustBoxReward: number;
    posTotalReward: number;
    posPendingReward: number;
    posStakeReward: number;
    posTrendReward: number;
    posBoxReward: number;
    presaledReward: number;
    contributeValue: number;
  }
const userInfo = atom<UserInfo | null>(null);

export const useAppInfo = () => {
    return useAtom(userInfo);
}