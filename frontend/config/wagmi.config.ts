import { connectorsForWallets } from "@rainbow-me/rainbowkit";
import {
  binanceWallet,
  injectedWallet,
  metaMaskWallet,
  okxWallet,
  rainbowWallet,
  tokenPocketWallet,
  uniswapWallet,
  walletConnectWallet,
} from "@rainbow-me/rainbowkit/wallets";
import { createClient, http } from "viem";
import { mainnet, bevmMainnet, merlin, arbitrum, bsc } from "viem/chains";
import { createConfig } from "wagmi";

const projectId = "123e23ac15abc13f7df4392e27f9c070";

const connectors = connectorsForWallets(
  [
    {
      groupName: "Recommended",
      wallets: [
        okxWallet,
        binanceWallet,
        tokenPocketWallet,
        metaMaskWallet,
        // walletConnectWallet,
        uniswapWallet,
      ],
    },
  ],
  {
    appName: "CycleX",
    projectId,
  }
);
export const config = createConfig({
  connectors,
  chains: [bsc],
  transports: {
    [bsc.id]: http(),
  },
  ssr: true,
});
