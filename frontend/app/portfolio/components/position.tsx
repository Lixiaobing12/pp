'use client'

import { useCustomStakeInfo } from "@/common/hooks/useCustomStakeInfo";
import BigNumber from "bignumber.js";

export default function Position() {
    const { userStakeInfo } = useCustomStakeInfo();
    return (
        <div className="w-full rounded-3xl bg-content p-5">
            <div>
                {!userStakeInfo ? (<div>
                    <p className="text-center">No position yet</p>
                    <p className="text-center text-[#777575] text-sm">Stake coins to earn a share of fees collected by FUST</p>
                </div>) :
                    <div className="grid grid-cols-3 gap-4">
                        <div className="flex flex-col items-center">
                            <div className="text-[#ec502c]">{BigNumber(userStakeInfo.totalContractStake).toFixed(2)} FUST</div>
                            <div className="text-[#777575]">Contract</div>
                        </div>

                        <div className="flex flex-col items-center">
                            <div className="text-[#ec502c]">{BigNumber(userStakeInfo.totalBondStake).toFixed(2)} FUST</div>
                            <div className="text-[#777575]">Bond</div>
                        </div>

                        <div className="flex flex-col items-center">
                            <div className="text-[#ec502c]">{BigNumber(userStakeInfo.totalOptionStake).toFixed(2)} FUST</div>
                            <div className="text-[#777575]">Option</div>
                        </div>
                    </div>}
                {/* <div className="flex gap-2 items-center my-4">
                    <Input
                        value={inviteUrl}
                        placeholder="Connect Wallet And Generate Link"
                        className="outline-0 bg-transparent text-sm text-center flex-1 rounded-full disabled:text-white"
                        disabled
                    />
                    <Copy size={18} color="#fff" onClick={handleCopy} />
                </div> */}
                {/* <div className="text-center text-[#777575] text-sm">
                    {appInfo && appInfo.parentAddr && (
                        <p>
                            My referrer:
                            {appInfo?.parentAddr?.replace(/^(.{12}).*(.{4})$/, "$1...$2")}
                        </p>
                    )}
                </div> */}
            </div>
        </div>
    )
}
