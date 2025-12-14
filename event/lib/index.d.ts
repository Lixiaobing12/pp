import type { PublicClient } from "viem";


declare global {
    var client: PublicClient | undefined;
}