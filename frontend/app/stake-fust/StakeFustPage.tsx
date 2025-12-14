"use client";

import { fust_contract_config } from "@/lib/constanst";
import { ChevronLeft, Loader } from "lucide-react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import {
    useAccount,
    useClient,
    useReadContract,
    useReadContracts,
    useWriteContract,
} from "wagmi";
import mainerAbi from "@/lib/abis/mainer.json";
import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { formatEther, maxUint256, parseEther } from "viem";
import { Button } from "@/components/ui/button";
import { waitForTransactionReceipt } from "viem/actions";
import { useToast } from "@/hooks/use-toast";
import { StakeType, stakeTypeItemStoreAtom } from "@/common/store";
import { useAtomValue } from "jotai";
import Orders from "./components/Orders";
import { useTodayActiveStake } from "@/common/hooks/useTodayActiveStake";

const getStakeTypeDeadline: Record<StakeType, number> = {
    [StakeType.Contract]: 15 * 86400,
    [StakeType.Bond]: 21 * 86400,
    [StakeType.Option]: 28 * 86400,
};

export default function StakeFustPage() {
    const stakeTypeItems = useAtomValue(stakeTypeItemStoreAtom);
    const searchParams = useSearchParams();
    const { stakeCommonInfo } = useTodayActiveStake();
    const type = searchParams.get("t") as StakeType | null;
    const targetStakeCommonInfo = useMemo(() => {
        return stakeCommonInfo.find((item) => item.stakeType === type)
    }, [stakeCommonInfo])
    const [loading, setLoading] = useState(false);
    const [disabled, setDisabled] = useState(false);
    const account = useAccount();
    const { writeContractAsync } = useWriteContract();
    const client = useClient();
    const navigate = useRouter();

    const [amount, setAmount] = useState("");
    const { toast } = useToast();

    const { data, refetch } = useReadContracts({
        contracts: [
            {
                ...fust_contract_config,
                functionName: "balanceOf",
                args: [account.address!],
            },
            {
                ...fust_contract_config,
                functionName: "allowance",
                args: [
                    account?.address!,
                    process.env.NEXT_PUBLIC_POSEIDON_MAINER as `0x${string}`,
                ],
            },
        ],
        query: {
            enabled: account.isConnected,
        },
    });
    const { data: fustPrice }: any = useReadContract({
        address: process.env.NEXT_PUBLIC_POSEIDON_MAINER as `0x${string}`,
        abi: mainerAbi,
        functionName: "swapPrice",
        query: {
            enabled: account.isConnected,
        },
    });

    const value = useMemo(() => {
        return fustPrice && amount ? +formatEther(fustPrice) * Number(amount) : 0;
    }, [fustPrice, amount]);

    const handleStake = useCallback(async () => {
        if (loading || !data?.[0]?.result) return;
        setLoading(true);
        try {
            if (BigInt(data[1].result ?? 0) < parseEther(amount)) {
                const hash = await writeContractAsync({
                    ...fust_contract_config,
                    functionName: "approve",
                    args: [
                        process.env.NEXT_PUBLIC_POSEIDON_MAINER as `0x${string}`,
                        maxUint256,
                    ],
                });
                await waitForTransactionReceipt(client!, { hash });
            }
            const hash = await writeContractAsync({
                address: process.env.NEXT_PUBLIC_POSEIDON_MAINER as `0x${string}`,
                abi: mainerAbi,
                functionName: "stake",
                args: [type, parseEther(amount), getStakeTypeDeadline[type!]],
            });
            await waitForTransactionReceipt(client!, { hash });
            setLoading(false);
            toast({
                title: "Stake successful",
                description: "You have successfully staked your FUST",
                duration: 2000,
            });
            refetch();
        } catch (error) {
            console.error(error);
            setLoading(false);
            toast({
                variant: "destructive",
                title: "Stake failed",
                description: "Please try again later",
                duration: 2000,
            });
            refetch();
        }
    }, [amount, loading, setLoading, data]);

    const stakeTypeItem = useMemo(() => {
        return stakeTypeItems.find((item) => item.stakeType === type);
    }, [stakeTypeItems, type])

    useEffect(() => {
        if ((data?.[0]?.result ?? BigInt(0)) >= parseEther(amount) && +amount >= Number(stakeTypeItem?.minStakeAmount ?? 0)) {
            setDisabled(false);
        } else {
            setDisabled(true);
        }
    }, [data, amount, setDisabled, stakeTypeItem]);
    return (
        <div className="">
            <div className="flex gap-3 p-4 items-center">
                <div
                    className="bg-[#1e1e1e] rounded-xl p-1 w-fit"
                    onClick={() => navigate.back()}
                >
                    <ChevronLeft strokeWidth={1} />
                </div>
                <span className="text-[#f5f5f5] text-xl font-medium">Stake</span>
            </div>

            <div className="bg-content rounded-2xl p-4 space-y-2">
                <div className="flex items-center">
                    <input
                        value={amount}
                        placeholder={`Min ${stakeTypeItem?.minStakeAmount ?? 0}`}
                        className="flex-1 outline-0 bg-transparent text-xl"
                        type="number"
                        min={stakeTypeItem?.minStakeAmount}
                        onChange={(e) => {
                            const otherCoinValue = e.target.value;
                            const validValue = otherCoinValue.replace(/[^0-9.]/g, "");
                            const parts = validValue.split(".");
                            const newValue =
                                parts.length > 2
                                    ? parts[0] + "." + parts.slice(1).join("")
                                    : validValue;
                            setAmount(newValue);
                        }}
                    />
                    <div className="flex items-center justify-center gap-1">
                        <span className="text-lg">FUST</span>
                        <Image src="/svg/logo.svg" alt="icon" width={16} height={16} />
                    </div>
                </div>
                <div className="flex justify-between items-center text-sm text-[#777575]">
                    <div>${value.toFixed(2)}</div>
                    <div className="flex items-center leading-none gap-1">
                        <svg
                            viewBox="0 0 16 16"
                            fill="currentColor"
                            xmlns="http://www.w3.org/2000/svg"
                            className="size-4 shrink-0"
                        >
                            <g id="Wallet2-16">
                                <path
                                    id="Subtract"
                                    opacity="0.3"
                                    fillRule="evenodd"
                                    clipRule="evenodd"
                                    d="M4.55989 1.87677C2.72865 2.11546 1.43764 3.79347 1.67633 5.62471L2.21657 9.76939C2.45527 11.6006 4.13327 12.8916 5.96451 12.6529L11.7671 11.8966C13.5983 11.6579 14.8893 9.9799 14.6506 8.14867L14.1104 4.00398C13.8717 2.17275 12.1937 0.881736 10.3624 1.12043L4.55989 1.87677ZM10.4882 5.31916C9.80152 5.40867 9.31739 6.03792 9.4069 6.72463C9.49641 7.41135 10.1257 7.89547 10.8124 7.80597L11.6413 7.69792C12.328 7.60841 12.8122 6.97915 12.7226 6.29244C12.6331 5.60573 12.0039 5.1216 11.3172 5.21111L10.4882 5.31916Z"
                                    fill="currentColor"
                                ></path>
                                <rect
                                    id="Rectangle 2"
                                    x="0.666016"
                                    y="2.14844"
                                    width="14.461"
                                    height="12.5329"
                                    rx="3.85626"
                                    fill="currentColor"
                                ></rect>
                                <rect
                                    id="Rectangle 74"
                                    x="9.34375"
                                    y="6.96875"
                                    width="3.85626"
                                    height="2.8922"
                                    rx="1.4461"
                                    fill="#1e1e1e"
                                ></rect>
                            </g>
                        </svg>
                        {formatEther(data?.[0]?.result ?? BigInt(0))} FUST
                    </div>
                </div>
            </div>

            <div className="bg-content rounded-2xl p-4 mt-4 text-sm">
                <div className="flex items-center justify-between mb-4">
                    <span className="text-[#777575]">Type</span>
                    <span className="">
                        {type === StakeType.Contract
                            ? "Contract"
                            : type === StakeType.Bond
                                ? "Bond"
                                : type === StakeType.Option
                                    ? "Option"
                                    : "Unknown"}
                    </span>
                </div>

                <div className="flex items-center justify-between mb-4">
                    <span className="text-[#777575]">Duration</span>
                    <span className="">
                        {targetStakeCommonInfo?.lockedDays ?? '-- '}-Day
                    </span>
                </div>

                <div className="flex items-center justify-between">
                    <span className="text-[#777575]">Interest</span>
                    <div className="text-right">
                        <span className="text-[#ec502c]">{`${((targetStakeCommonInfo?.fUSTRewardRate ?? '--'))}%`} <span className="text-xs">FUST/D</span></span>
                        <span className="mx-1">+</span>
                        <span className="text-[#ec502c]">{`${((targetStakeCommonInfo?.pOSRewardRate ?? '--'))}%`} <span className="text-xs">POS/D</span></span>
                        <br />
                        <span className="mx-1">+</span>
                        <span className="text-[#ec502c]">Bonus</span>
                    </div>
                </div>
            </div>

            <div className="mt-10 min-h-[500px] rounded-t-3xl bg-content p-4">
                <Orders />
            </div>
            <Button
                className="fixed bottom-20 right-4 left-4 h-12 rounded-xl bg-[#ec502c]"
                disabled={disabled}
                onClick={handleStake}
            >
                {loading ? <Loader className="mr-2 h-4 w-4 animate-spin" /> : "Stake"}
            </Button>
        </div>
    );
}
