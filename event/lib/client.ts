import { createPublicClient, fallback, http, type PublicClient } from "viem";
import { bsc, bscTestnet } from "viem/chains";

let client: PublicClient | undefined;
export async function getClient(): Promise<PublicClient> {
  if (!client) {
    const rpcUrls = await fetch("https://chainlist.org/rpcs.json")
      .then((res) => res.json())
      .then(
        (data: unknown) =>
          (data as any[])
            .find((v: any) =>
              v.name.includes(
                process.env.CHAIN === "testnet"
                  ? "BNB Smart Chain Testnet"
                  : "BNB Smart Chain Mainnet"
              )
            )
            ?.rpc?.map((v: any) => v.url) ?? []
      );
    client = createPublicClient({
      chain: process.env.CHAIN === "testnet" ? bscTestnet : bsc,
      transport: fallback(
        [process.env.RPC_URL, ...rpcUrls].map((url) => http(url))
      ),
    });
  }
  return client;
}
