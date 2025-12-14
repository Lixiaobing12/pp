import { SwapConfigItem } from "@/hooks/useSwapConfig";
import { atom } from "jotai";

export const otherCoinValue = atom("");
export const fustValue = atom("");
export const otherCoinSelector = atom<SwapConfigItem>();
export const transferType = atom<"Buy" | "Sell">("Buy");