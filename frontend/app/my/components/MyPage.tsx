'use client';

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { useAppInfo } from "@/hooks/useAppInfo";
import { fust_contract_config, pos_contract_config } from "@/lib/constanst";
import { Loader } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { formatEther } from "viem";
import { useAccount, useReadContracts, useSignMessage } from "wagmi";
import { Records } from "./Records";
import { cn } from "@/lib/utils";
import { SubRecord } from "./SubList";
import { StakeType, StakeTypeItemInfo, stakeTypeItemStoreAtom } from "@/common/store";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useTodayActiveStake } from "@/common/hooks/useTodayActiveStake";
import { useAtomValue } from "jotai";

type StakeTypeItemInfoWithStakeType = StakeTypeItemInfo & { stakeType: StakeType }
export default function MyPage() {
    const account = useAccount();
    const [userInfo] = useAppInfo();
    const [loading, setLoading] = useState(false);
    const [reDepositLoading, setReDepositLoading] = useState(false);
    const { toast } = useToast()
    const { signMessageAsync } = useSignMessage()
    const { stakeTypeRecord } = useTodayActiveStake();
    const [recordSymbol, setRecordSymbol] = useState<'0' | '1' | '2'>('0');
    const [stakeTypeRecordList, setStakeTypeRecordList] = useState<StakeTypeItemInfoWithStakeType[]>([])
    const [open, setOpen] = useState(false);
    const stakeTypeItems = useAtomValue(stakeTypeItemStoreAtom);

    const { data: balances } = useReadContracts({
        contracts: [
            {
                ...fust_contract_config,
                functionName: "balanceOf",
                args: [account.address!]
            },
            {
                ...pos_contract_config,
                functionName: "balanceOf",
                args: [account.address!]
            }
        ],
        query: {
            enabled: account.isConnected,
            initialData: [
                { result: BigInt(0), status: "success" },
                { result: BigInt(0), status: "success" }
            ],
        }
    })

    const handleBuyBox = async () => {
        if (loading || Number(userInfo?.contributeValue) <= 10000) return;
        setLoading(true);
        fetch('/web/appUser/openBox', {
            method: 'POST',
            headers: { 'x-token': localStorage.getItem('token') || '' },
            body: JSON.stringify({ count: 1 })
        }).then(res => res.json()).then(res => {
            setLoading(false);
            if (res.code === 0) {
                toast({ title: 'Open Box Success', description: 'Open Box Success' })
            } else {
                toast({ title: 'Open Box Failed', description: 'Please try again later', variant: 'destructive' })
            }
        })
    }

    const handleReDeposit = async (stakeType: StakeType) => {
        if (reDepositLoading || !Number(userInfo?.fustPendingReward)) return;
        const stakeTypeItem = stakeTypeItems.find((item) => item.stakeType === stakeType);
        if (!stakeTypeItem) return;
        if (Number(userInfo?.fustPendingReward) < Number(stakeTypeItem.minStakeAmount)) {
            toast({ title: 'Re-Deposit Failed', description: `Re-Deposit Failed, Min ${stakeTypeItem.minStakeAmount} FUST`, variant: 'destructive' })
            return;
        }
        const message = await signMessageAsync({ message: `Re-Deposit ${Number(userInfo?.fustPendingReward).toFixed(2)} FUST` }).catch(() => { })
        try {
            if (!message) return;
            await fetch('/web/poseidonStakeOrder/createReinvestPoseidonStakeOrder', {
                method: 'POST',
                headers: { 'x-token': localStorage.getItem('token') || '' },
                body: JSON.stringify({ stakeAmount: Number(userInfo?.fustPendingReward), stakeType })
            }).then(res => res.json()).then(res => {
                if (res.code === 0) {
                    toast({ title: 'Re-Deposit Success', description: 'Re-Deposit Success' })
                    setReDepositLoading(false);
                } else {
                    toast({ title: 'Re-Deposit Failed', description: 'Please try again later', variant: 'destructive' })
                    setReDepositLoading(false);
                }
            })
        } catch (err) {
            console.log(err)
            setReDepositLoading(false);
            toast({ title: 'Re-Deposit Failed', description: 'Please try again later', variant: 'destructive' })
        }
    };

    useEffect(() => {
        const list: StakeTypeItemInfoWithStakeType[] = [];
        for (const key in stakeTypeRecord) {
            list.push({ ...stakeTypeRecord[key as unknown as StakeType], stakeType: key as unknown as StakeType })
        }
        setStakeTypeRecordList(list);
    }, [stakeTypeRecord])
    return (
        <div className="min-h-screen">
            <div className="flex w-full items-center p-6">
                <h1 className="text-3xl">Portfolio</h1>
            </div>

            <div className="relative flex w-full flex-col overflow-hidden rounded-3xl bg-content p-5">
                <div className="flex items-center gap-2 text-[#777575]">
                    <Image src="/svg/bnb.svg" alt="BNB CHAIN ICON" width={20} height={20} />
                    <span>{account.address?.replace(/^(.{6}).*(.{4})/, '$1...$2') ?? 'Not connected'}</span>
                    <div className="bg-[#ec502c] text-white px-2 rounded-full text-xs">V{userInfo?.level ?? 0}</div>
                </div>
                <div className="my-4 space-y-2">
                    <div className="text-sm text-[#777575] flex items-center"><p className="min-w-14">$FUST:</p> <span className="text-white text-base">{formatEther(balances![0].result ?? BigInt(0))}</span></div>
                    <div className="text-sm text-[#777575] flex items-center"><p className="min-w-14">$POS: </p><span className="text-white text-base">{formatEther(balances![1].result ?? BigInt(0))}</span></div>
                    <div className="text-sm text-[#777575] flex items-center"><p className="min-w-14">Bond: </p><span className="text-white text-base">{userInfo?.contributeValue ?? 0}</span>
                        <Dialog>
                            <DialogTrigger>
                                <div className="text-xs text-[#ec502c] border-[#ec502c] border rounded-full px-2 ml-4">Get Box</div>
                            </DialogTrigger>
                            <DialogContent className="w-[90vw] rounded-3xl bg-content border-0">
                                <DialogHeader>
                                    <DialogTitle />
                                </DialogHeader>

                                <div className="flex justify-center items-center relative">
                                    <Image src="/poseidon/box.png" alt="box" width={230} height={230} />
                                    {/* <i className="text-[#ec502c] text-sm absolute right-0 top-6"> +80 $POS</i> */}
                                </div>

                                <button
                                    className="bg-[#ec502c] text-white py-2 px-4 rounded-2xl w-full flex items-center justify-center"
                                    onClick={handleBuyBox}
                                    disabled={loading || Number(userInfo?.contributeValue) < 10000}
                                >
                                    {loading ? (
                                        <Loader className="animate-spin" size={22} />
                                    ) : Number(userInfo?.contributeValue) > 10000 ? (
                                        `Payment 10,000 Bond Get 1 Box(80 $POS)`
                                    ) : 'Bond Not Enough'}
                                </button>

                                <p className="text-xs text-[#777575] text-center">* You can get 1 box(80 $POS) for 10,000 bond.</p>
                            </DialogContent>
                        </Dialog>
                    </div>
                </div>
                <div
                    className="bg-image !-right-8 !bottom-0"
                    style={{ backgroundImage: "url('/poseidon/portfolio.webp')", width: "220px", height: '300px' }}
                ></div>
            </div>

            <div>
                <div className="text-xl mt-7 ml-4">Wallet</div>
            </div>
            <div className="rounded-3xl bg-content p-5 space-y-4">
                <div className="grid grid-cols-3 relative">
                    <div className="flex flex-col items-center justify-center gap-1">
                        <div className="text-[#ec502c]">{Number(userInfo?.posTotalReward).toFixed(2)}</div>
                        <div className="text-xs text-[#777575]">Total($POS)</div>
                    </div>

                    <div className="flex flex-col items-center justify-center">
                        <div className="text-[#ec502c]">{Number(userInfo?.posPendingReward).toFixed(2)}</div>
                        <div className="text-xs text-[#777575]">Pending($POS)</div>
                    </div>

                    <div className="flex flex-col items-center justify-center">
                        <div className="text-[#ec502c]">{Number(userInfo?.posStakeReward).toFixed(2)}</div>
                        <div className="text-xs text-[#777575]">Stake($POS)</div>
                    </div>
                </div>
                <div className="flex gap-2 mb-6">
                    <Link href="/withdraw" className="w-full">
                        <Button className="w-full bg-[#ec502c] rounded-lg">Withdraw</Button>
                    </Link>
                </div>

                <div className="grid grid-cols-3 relative">
                    <div className="flex flex-col items-center justify-center gap-1">
                        <div className="text-[#ec502c]">{Number(userInfo?.fustTotalReward).toFixed(2)}</div>
                        <div className="text-xs text-[#777575]">Total($FUST)</div>
                    </div>

                    <div className="flex flex-col items-center justify-center">
                        <div className="text-[#ec502c]">{Number(userInfo?.fustPendingReward).toFixed(2)}</div>
                        <div className="text-xs text-[#777575]">Pending($FUST)</div>
                    </div>

                    <div className="flex flex-col items-center justify-center">
                        <div className="text-[#ec502c]">{Number(userInfo?.fustStakeReward).toFixed(2)}</div>
                        <div className="text-xs text-[#777575]">Stake($FUST)</div>
                    </div>
                </div>
                <div className="flex gap-2 mb-6">
                    <Link href="/withdraw" className="w-full">
                        <Button className="w-full bg-[#ec502c] rounded-lg">Withdraw</Button>
                    </Link>
                    <Popover open={open} onOpenChange={setOpen}>
                        <PopoverTrigger>
                            <Button className="w-full border-[#ec502c] border text-[#ec502c] rounded-lg">
                                {reDepositLoading ? (
                                    <Loader className="animate-spin" size={22} />
                                ) : 'Re-Deposit'}</Button>
                        </PopoverTrigger>
                        <PopoverContent className="bg-content border-0">
                            <div className="space-y-4">
                                {stakeTypeRecordList.map((item) => (
                                    <div key={item?.label}>
                                        <Button className="w-full border-[#ec502c] border text-[#ec502c] rounded-lg" onClick={() => {
                                            handleReDeposit(item.stakeType);
                                            setOpen(false);
                                        }} disabled={reDepositLoading || !item.todayActive}>
                                            {item.label}
                                        </Button>
                                    </div>
                                ))}
                            </div>
                        </PopoverContent>
                    </Popover>

                    <Link href="/swap" className="w-full">
                        <Button className="w-full rounded-lg">Swap</Button>
                    </Link>
                </div>

                <div>
                    <div className="flex gap-2 mt-2">
                        <span className={cn("underline p-2 text-[#777575]", { 'text-[#ec502c]': recordSymbol === '0' })} onClick={() => setRecordSymbol('0')}>FUST</span>
                        <span className={cn("underline p-2 text-[#777575]", { 'text-[#ec502c]': recordSymbol === '1' })} onClick={() => setRecordSymbol('1')}>POS</span>
                        <span className={cn("underline p-2 text-[#777575]", { 'text-[#ec502c]': recordSymbol === '2' })} onClick={() => setRecordSymbol('2')}>Bond</span>
                    </div>
                    <Records symbol={recordSymbol} />
                </div>
            </div>

            <div className="text-xl mt-7 ml-4">Team</div>
            <div className="rounded-3xl bg-content p-5 space-y-4">
                <div className="grid grid-cols-3 relative">
                    <div className="flex flex-col items-center justify-center gap-1">
                        <div className="text-[#ec502c]">{Number(userInfo?.selfhash).toFixed(2)}</div>
                        <div className="text-xs text-[#777575]">My Hash</div>
                    </div>

                    <div className="flex flex-col items-center justify-center">
                        <div className="text-[#ec502c]">{Number(userInfo?.teamhash).toFixed(2)}</div>
                        <div className="text-xs text-[#777575]">Team Hash</div>
                    </div>

                    <div className="flex flex-col items-center justify-center">
                        <div className="text-[#ec502c]">{Number(userInfo?.teamCount).toFixed(0)}</div>
                        <div className="text-xs text-[#777575]">Team Members</div>
                    </div>
                </div>
                <SubRecord />
            </div>
        </div>
    )
}