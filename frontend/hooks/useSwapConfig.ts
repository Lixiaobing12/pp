import config from "@/config/swapcoinconfig.json";
import { useEffect, useState } from "react";
import fustabi from "@/lib/abis/fust.json";
import { erc20Abi } from "viem";

export interface SwapConfigItem {
  address: string;
  name: string;
  symbol: string;
  abi: typeof erc20Abi;
  icon: string;
  chainlinkFeed?: string;
  chainlinkFeedDecimals?: number;
}
export const useSwapConfig = () => {
  const [inputs, setInputs] = useState<SwapConfigItem[]>([]);
  const [outputs, setOutputs] = useState<SwapConfigItem>();

  useEffect(() => {
    const _items: SwapConfigItem[] = [];
    for (const item of config) {
      _items.push({
        address: item.address,
        name: item.name,
        symbol: item.symbol,
        abi: erc20Abi,
        icon: item.icon,
        chainlinkFeed: item.chainlinkFeed,
        chainlinkFeedDecimals: item.chainlinkFeedDecimals,
      });
    }
    setInputs(_items);

    setOutputs({
      address: process.env.NEXT_PUBLIC_FUST!,
      name: "FUST",
      symbol: "FUST",
      abi: erc20Abi,
      icon: "/svg/logo.svg",
    });
  }, []);

  return {
    otherCoins: inputs,
    fust: outputs,
  };
};
