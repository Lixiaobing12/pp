'use client';

import { useAtom, useAtomValue } from "jotai";
import { StakeType, stakeTypeItemStoreAtom } from "@/common/store";
import { useAccount, useReadContract } from "wagmi";
import { fust_contract_config } from "@/lib/constanst";
import mainerAbi from '@/lib/abis/mainer.json';
import { useCallback } from "react";
import { formatEther } from "viem";

export default function TotalStake() {
    const stakeTypeItemStore = useAtomValue(stakeTypeItemStoreAtom);
    const account = useAccount();
    const { data: fustPrice }: any = useReadContract({
        address: process.env.NEXT_PUBLIC_POSEIDON_MAINER as `0x${string}`,
        abi: mainerAbi,
        functionName: "swapPrice",
        query: {
            enabled: account.isConnected,
            initialData: BigInt(0)
        },
    });
    const totalStakeValue = useCallback(() => {
        if (stakeTypeItemStore.length) {
            const targetItem = stakeTypeItemStore.find((item) => item.stakeType === StakeType.Option);
            return targetItem?.totalStakeValue ?? 0
        }
        return 0
    }, [stakeTypeItemStore])

    return (
        <div className="w-full rounded-3xl bg-content p-5 text-left">
            <div>
                <p className="text-xl">{totalStakeValue().toFixed(2)} FUST</p>
                <p className="text-[#777575] text-sm">$ {Number(totalStakeValue() * +formatEther(fustPrice as bigint).toString()).toFixed(2)} USD</p>
            </div>
        </div>
    )
}