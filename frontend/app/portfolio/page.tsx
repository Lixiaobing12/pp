'use client';
import { Button } from "@/components/ui/button";
import Position from "./components/position";
import TotalStake from "./components/totalstake";
import Link from "next/link";
import { useTodayActiveStake } from "@/common/hooks/useTodayActiveStake";
import { useMemo } from "react";
import { StakeType } from "@/common/store";

export default function () {
    const { stakeCommonInfo } = useTodayActiveStake();
    const targetStakeCommonInfo = useMemo(() => {
        return stakeCommonInfo.find((item) => item.stakeType === StakeType.Option)
    }, [stakeCommonInfo])
    return <div className="">
        <div className="flex w-full items-center p-6">
            <h1 className="text-xl font-bold">Staking on Poseidon</h1>
        </div>
        <div className="flex cursor-pointer items-center bg-gradient-to-r from-[#EC502C] to-[#FF8F39] p-[12px_16px] text-white mb-4">
            <div className="flex flex-col gap-s">
                <p className="inline-flex items-center">
                    <span className="inline text-lg">Option</span>
                </p>
                <p className="text-sm">{targetStakeCommonInfo?.lockedDays ?? 360}-Day | {targetStakeCommonInfo?.fUSTRewardRate ?? 0.7}% FUST Daily + {targetStakeCommonInfo?.pOSRewardRate ?? 0.1}% POS + Bonus</p>
            </div>
        </div>
        <div className="bg-content rounded-2xl relative overflow-hidden p-4">
            <div
                className="bg-image h-[220px]"
                style={{ backgroundImage: "url('/poseidon/portfolio.webp')", width: '60%' }}
            ></div>
            <h2 className="text-base relative z-10 w-1/2">
                Earn a share of the protocol’s fees while staking FUST
            </h2>
            <div className="flex items-center justify-between gap-2 text-white relative z-10 mt-8">
                <Link className="w-full" href='/stake-fust?t=2'>
                    <Button className="w-full h-12 rounded-xl bg-[#ec502c] text-base">Stake</Button>
                </Link>
                <Link className="w-full" href='/unstake'>
                    <Button className="w-full h-12 rounded-xl text-base bg-[#2f2f2f]">UnStake</Button>
                </Link>
            </div>
        </div>


        <div>
            <div className="text-xl mt-7 ml-4 mb-4">My position(staking)</div>
        </div>
        <Position />

        <div>
            <div className="text-xl mt-7 ml-4 mb-4">Total Staked</div>
        </div>
        <TotalStake />

        <div>
            <div className="text-xl mt-7 ml-4 mb-4">FAQ</div>
        </div>

        <div className="bg-content flex flex-col gap-2 border-none p-4 rounded-3xl">
            <div className="border-b border-solid border-main pb-2 border-[#ffffff20]">
                <h3 className="mb-2">
                    What is Staking?
                </h3>
                <div className="flex flex-col gap-2 text-secondary"></div>
                <p className="text-[#777575] text-sm">
                    Staking involves locking up funds in a decentralized protocol. In
                    return, stakers receive yields either in the form of additional
                    tokens or through an increase in the value of their staked tokens.
                </p>
            </div>
            <div className="border-b border-solid border-main pb-2 border-[#ffffff20]">
                <h3 className="mb-2">
                    How are the staking rewards funded?
                </h3>
                <div className="flex flex-col gap-2 text-secondary"></div>
                <p className="text-[#777575] text-sm">
                    On Poseidon, you can stake FUST. The rewards for staking FUST are funded through
                    the distribution
                    of fees collected by the platform.
                </p>
            </div>
            <div className="border-b border-solid border-main pb-2 border-[#ffffff20]">
                <h3 className="mb-2">
                    What is FUST?
                </h3>
                <div className="flex flex-col gap-2 text-secondary"></div>
                <p className="text-[#777575] text-sm">
                    FUST is a native token of Poseidon,
                    aimed at distributing the protocol's earnings via token staking.
                </p>
            </div>
            <div className="border-b border-solid border-main pb-2 border-[#ffffff20]">
                <h3 className="mb-2">
                    How often are rewards distributed?
                </h3>
                <div className="flex flex-col gap-2 text-secondary"></div>
                <p className="text-[#777575] text-sm mb-3">Rewards are calculated daily.
                    The amount you receive depends on your share of staked tokens and the volume of fees earned by Poseidon.</p>
                <p className="text-[#777575] text-sm mb-3">The rewards distribution is delayed now.
                    Our team works hard to make it regular and appreciates your patience during this period.</p>
                <p className="text-[#777575] text-sm"><b className="font-bold">Make note:</b> only active FUST stakers are rewarded.
                    If you don't have staked funds at the time of distribution,
                    you won't be rewarded for the period of staking since the previous distribution.</p>
            </div>
            <div className="pb-2">
                <h3 className="mb-2">
                    How can I unstake my FUST tokens?
                </h3>
                <div className="flex flex-col gap-2 text-secondary"></div>
                <p className="text-[#777575] text-sm mb-3">
                    Click Unstake and choose how to withdraw your funds.
                    You can unstake them immediately with a 10% penalty or wait 72 hours to unstake without a service fee.
                    A network fee is charged regardless of the chosen way of unstaking.
                    It's a mandatory payment for processing your transaction in the blockchain.
                </p>
                <p className="text-[#777575] text-sm ">
                    <b className="font-bold">Make note:</b> along with the chosen amount of your tokens,
                    the proportional amount of rewards will also be withdrawn.
                </p>
            </div>
        </div>
    </div>
}