'use client'
import { ChevronLeft, Loader } from "lucide-react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useAppInfo } from "@/hooks/useAppInfo";
import { useToast } from "@/hooks/use-toast";
import { useSignMessage } from "wagmi";

export default function WithdrawPage() {
    const navigate = useRouter();
    const [amount, setAmount] = useState("");
    const [loading, setLoading] = useState(false);
    const [userInfo] = useAppInfo();

    const [withdrawType, setWithdrawType] = useState("FUST");
    const { toast } = useToast();
    const { signMessageAsync } = useSignMessage();
    const handleWithdraw = async () => {
        if (loading) return;
        const max = Number(withdrawType === "FUST" ? userInfo?.fustPendingReward : userInfo?.posPendingReward);
        if (Number(max.toFixed(2)) < Number(amount)) return;
        setLoading(true)
        try {
            await signMessageAsync({
                message: `Withdraw ${amount} ${withdrawType} from Poseidon`
            });
            fetch('/web/appUser/createWithdrawPoseidonAppUser', {
                method: 'POST',
                headers: { 'x-token': localStorage.getItem('token') || '' },
                body: JSON.stringify({ amount: Number(amount) > max ? max : Number(amount), tokenAddr: withdrawType === "FUST" ? process.env.NEXT_PUBLIC_FUST : process.env.NEXT_PUBLIC_POS })
            }).then(res => res.json()).then(res => {
                setLoading(false)
                if (res.code === 0) {
                    toast({ title: 'Withdraw Success', description: 'Please wait for the transaction to be confirmed' })
                } else {
                    toast({ title: 'Withdraw Failed', description: 'Please try again later', variant: 'destructive' })
                }
            })
        } catch (error) {
            toast({ title: 'Withdraw Failed', description: 'Please try again later', variant: 'destructive' })
            setLoading(false)
        }
    };


    return (
        <div className="h-screen">
            <div className="flex gap-3 p-4 items-center">
                <div
                    className="bg-[#1e1e1e] rounded-xl p-1 w-fit"
                    onClick={() => navigate.back()}
                >
                    <ChevronLeft strokeWidth={1} />
                </div>
                <span className="text-[#f5f5f5] text-xl font-medium">Withdraw</span>
            </div>

            <div className="bg-content rounded-2xl p-4 py-6 space-y-2">
                <div>
                    <RadioGroup value={withdrawType} onValueChange={setWithdrawType} orientation="vertical" className="flex justify-start mb-2">
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="FUST" id="FUST" />
                            <Label htmlFor="FUST" className="text-sm font-normal">FUST</Label>
                        </div>
                        <div className="flex items-center space-x-2 text-sm">
                            <RadioGroupItem value="POS" id="POS" />
                            <Label htmlFor="POS" className="text-sm font-normal">POS</Label>
                        </div>
                    </RadioGroup>
                </div>
                <div className="flex items-center">
                    <input
                        value={amount}
                        placeholder="0"
                        className="flex-1 outline-0 bg-transparent text-xl"
                        type="number"
                        min={0}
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
                        <span className="text-lg">{withdrawType}</span>
                        <Image src="/svg/logo.svg" alt="icon" width={16} height={16} />
                    </div>
                </div>
                <div className="text-xs text-white text-right">
                    Max: {Number(withdrawType === "FUST" ? userInfo?.fustPendingReward : userInfo?.posPendingReward).toFixed(2)}
                </div>
            </div>

            <Button
                className="fixed bottom-20 right-4 left-4 h-12 rounded-xl bg-[#ec502c]"
                disabled={loading}
                onClick={handleWithdraw}
            >
                {loading ? <Loader className="mr-2 h-4 w-4 animate-spin" /> : "Withdraw"}
            </Button>
        </div>
    )
}