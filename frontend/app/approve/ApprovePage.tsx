'use client'
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useSwapConfig } from "@/hooks/useSwapConfig";
import { useCallback, useState } from "react";
import { maxUint256 } from "viem";
import { waitForTransactionReceipt } from "viem/actions";
import { useClient, useWriteContract } from "wagmi";

export default function ApprovePage() {
    const { writeContractAsync } = useWriteContract();
    const client = useClient();
    const configs = useSwapConfig();
    const { toast } = useToast();
    const [loading, setLoading] = useState(false);
    const handleApprove = useCallback(async () => {
        try {
            if (configs.fust && configs.otherCoins.length && process.env.NEXT_PUBLIC_POSEIDON_MAINER?.startsWith('0x')) {
                setLoading(true);
                const miner = process.env.NEXT_PUBLIC_POSEIDON_MAINER as `0x${string}`
                await writeContractAsync({
                    address: configs.fust.address as `0x${string}`,
                    abi: configs.fust.abi,
                    functionName: "approve",
                    args: [miner, maxUint256]
                }).then(hash => waitForTransactionReceipt(client!, { hash }));
                for (const item of configs.otherCoins) {
                    await writeContractAsync({
                        address: item.address as `0x${string}`,
                        abi: item.abi,
                        functionName: "approve",
                        args: [miner, maxUint256]
                    }).then(hash => waitForTransactionReceipt(client!, { hash }))
                }
                toast({
                    title: "授权成功",
                });
                setLoading(false);
            }
        } catch (e) {
            setLoading(false);
            console.log(e);
            toast({
                title: "授权失败，请重试",
                variant: 'destructive'
            });
        }
    }, [writeContractAsync, client, configs])
    return (
        <div className="h-96 w-full p-10">
            <Button onClick={handleApprove} type="button" variant="secondary" size="lg">
                {loading ? '授权中...' : '授权'}
            </Button>
        </div>
    )
}