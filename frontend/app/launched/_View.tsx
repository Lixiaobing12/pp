"use client";

import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { useToast } from "@/hooks/use-toast";
import {
  invite_contract_config,
  ipos_contract_config,
  pos_contract_config,
  presale_contract_config,
  usdt_contract_config,
} from "@/lib/constanst";
import { Copy, Loader } from "lucide-react";
import Image from "next/image";
import { useMemo, useState } from "react";
import { formatEther, parseEther, zeroAddress } from "viem";
import { waitForTransactionReceipt } from "viem/actions";
import { useCopyToClipboard } from "@uidotdev/usehooks";
import {
  useAccount,
  useClient,
  useReadContracts,
  useWaitForTransactionReceipt,
  useWriteContract,
} from "wagmi";
import { Records } from "./components/Records";
import { useAppInfo } from "@/hooks/useAppInfo";

export default function LaunchpadView() {
  const [boxAmount, setBoxAmount] = useState(0);
  const [iposAmount, setIposAmount] = useState(0);
  const [appInfo] = useAppInfo();
  const { toast } = useToast();
  const client = useClient();
  const account = useAccount();
  const { data } = useReadContracts({
    contracts: [
      {
        ...presale_contract_config,
        functionName: "packageInfo",
        args: [BigInt(1)],
      },
      {
        ...presale_contract_config,
        functionName: "packageInfo",
        args: [BigInt(2)],
      },
      {
        ...presale_contract_config,
        functionName: "userPurchased",
        args: [account.address!],
      },
      {
        ...ipos_contract_config,
        functionName: "balanceOf",
        args: [account.address!],
      },
      {
        ...pos_contract_config,
        functionName: "balanceOf",
        args: [account.address!],
      },
      {
        ...invite_contract_config,
        functionName: "getInviter",
        args: [account.address!],
      },
    ],
    query: {
      enabled: account.isConnected,
      refetchInterval: 5000,
    },
  });

  const [buyBoxLoading, setBuyBoxLoading] = useState(false);
  const [buyNftLoading, setBuyNftLoading] = useState(false);
  const [, copy] = useCopyToClipboard();

  const { writeContractAsync } = useWriteContract();

  const [presale1, presale2, userPurchased, iposBalance, posBalance, parent] =
    data || [];

  const handleBuyBox = async () => {
    if (boxAmount > 0) {
      try {
        if (
          Number(formatEther(userPurchased?.result ?? BigInt(0))) +
          boxAmount * 40 >
          4000
        ) {
          toast({
            title: "Purchase Failed",
            description: "Over the limit of purchase",
            duration: 1500,
          });
          return;
        }
        setBuyBoxLoading(true);
        const hash1 = await writeContractAsync({
          ...usdt_contract_config,
          functionName: "approve",
          args: [
            presale_contract_config.address,
            parseEther((boxAmount * 40).toString()),
          ],
        });
        await waitForTransactionReceipt(client!, { hash: hash1 });

        const hash2 = await writeContractAsync({
          ...presale_contract_config,
          functionName: "purchased",
          args: [BigInt(1), BigInt(boxAmount)],
        });
        await waitForTransactionReceipt(client!, { hash: hash2 });

        toast({
          title: "Purchase Success",
          description:
            "You have successfully purchased the Diamond Mystery Box.",
          duration: 1500,
        });
        setBuyBoxLoading(false);
      } catch (e) {
        toast({
          title: "Purchase Failed",
          description: "Please try again later.",
          duration: 1500,
        });
        setBuyBoxLoading(false);
      }
    }
  };

  const handleBuyNft = async () => {
    if (iposAmount > 0) {
      try {
        if (
          Number(formatEther(userPurchased?.result ?? BigInt(0))) +
          iposAmount * 400 >
          4000
        ) {
          toast({
            title: "Purchase Failed",
            description: "Over the limit of purchase",
            duration: 1500,
          });
          return;
        }
        setBuyNftLoading(true);
        const hash1 = await writeContractAsync({
          ...usdt_contract_config,
          functionName: "approve",
          args: [
            presale_contract_config.address,
            parseEther((iposAmount * 400).toString()),
          ],
        });
        await waitForTransactionReceipt(client!, { hash: hash1 });

        const hash2 = await writeContractAsync({
          ...presale_contract_config,
          functionName: "purchased",
          args: [BigInt(2), BigInt(iposAmount)],
        });
        await waitForTransactionReceipt(client!, { hash: hash2 });

        setBuyNftLoading(false);
        toast({
          title: "Purchase Success",
          description: "You have successfully purchased the $IPOS NFT.",
          duration: 1500,
        });
      } catch (e) {
        toast({
          title: "Purchase Failed",
          description: "Please try again later.",
          duration: 1500,
        });
        setBuyNftLoading(false);
      }
    }
  };

  const inviteUrl = useMemo(() => {
    if (appInfo && appInfo.parentAddr) {
      return `${window.location.origin}/?code=${appInfo.userCode}`;
    }
    return "";
  }, [account, parent, appInfo]);

  const handleCopy = async () => {
    if (inviteUrl) {
      await copy(inviteUrl);
      toast({
        title: "Copied",
        duration: 1500,
      });
    }
  };
  return (
    <div className="p-4 space-y-4">
      <div className="flex w-full items-center">
        <h1 className="text-3xl font-bold">Launchpad</h1>
      </div>

      <div className="relative flex w-full flex-col overflow-hidden rounded-3xl bg-content p-5 h-[150px]">
        <h2 className="text-base relative z-10 w-2/3">
          Participate in IDO, purchase Diamond Mystery Box and IPOS tokens to
          earn $POS.
        </h2>
        <div
          className="bg-image h-[150px]"
          style={{ backgroundImage: "url('/poseidon/ido.png')", width: "50%" }}
        ></div>
      </div>

      <div>
        <div className="text-xl mt-7">JoinIn</div>
      </div>
      <div>
        <div className="rounded-3xl bg-content p-4">
          <div className="grid grid-cols-2 gap-4">
            <Image src="/poseidon/box.png" alt="box" width={230} height={230} />
            <div className="flex flex-col text-center gap-3">
              <h2 className="text-xl text-[#ec502c]">Diamond Mystery Box</h2>
              <p className="text-sm">
                {formatEther(presale1?.result?.[1] ?? BigInt(0))} $POS for IDO
                participants!
              </p>

              <div className="flex items-center gap-2">
                <Slider
                  value={[boxAmount]}
                  max={10}
                  step={1}
                  onValueChange={(value) => setBoxAmount(value[0])}
                  className="w-full"
                />
                <span className="text-sm">+{boxAmount}</span>
              </div>
            </div>
          </div>

          <div className="mt-4">
            <button
              className="bg-[#ec502c] text-white py-2 px-4 rounded-2xl w-full transition-all duration-300 ease-in-out active:scale-95 flex items-center justify-center"
              onClick={handleBuyBox}
              disabled={buyBoxLoading}
            >
              {buyBoxLoading ? (
                <Loader className="animate-spin" size={22} />
              ) : boxAmount > 0 ? (
                `Payment $${boxAmount * 40} U Get ${boxAmount * 80} $POS`
              ) : (
                "Purchase"
              )}
            </button>
          </div>
        </div>
      </div>

      <div>
        <div className="rounded-3xl bg-content p-4 mt-7">
          <div className="grid grid-cols-2 gap-4">
            <Image
              src="/poseidon/ipos.png"
              alt="ipos"
              width={230}
              height={230}
            />
            <div className="flex flex-col text-center gap-3">
              <h2 className="text-xl text-[#ec502c]">$IPOS NFT</h2>
              <p className="text-sm">
                🚀 1 IPOS NFT = Daily Dividends + FUST Fees +{" "}
                {formatEther(presale2?.result?.[1] ?? BigInt(0))} $POS! 🔥 Don’t
                Miss Out!
              </p>

              <div className="flex items-center gap-2">
                <Slider
                  value={[iposAmount]}
                  max={10}
                  step={1}
                  onValueChange={(value) => setIposAmount(value[0])}
                  className="w-full"
                />
                <span className="text-sm">+{iposAmount}</span>
              </div>
            </div>
          </div>

          <div className="mt-4">
            <button
              onClick={handleBuyNft}
              disabled={buyNftLoading}
              className="bg-[#ec502c] text-white py-2 px-4 rounded-2xl w-full transition-all duration-300 ease-in-out active:scale-95 flex items-center justify-center"
            >
              {buyNftLoading ? (
                <Loader className="animate-spin" size={22} />
              ) : iposAmount > 0 ? (
                `Payment $${iposAmount * 400} U Get ${iposAmount * 800} $POS`
              ) : (
                "Purchase"
              )}
            </button>
          </div>

          <div>
            <p className="text-sm text-center mt-4 text-[#777575]">
              Unlock 10% Daily Profits + 2% FUST Fees! Buy IPOS Tokens Now –
              Only 400U per NFT (800 $POS Bonus Each)! Stack Rewards & Maximize
              Earnings!
            </p>
          </div>
        </div>
      </div>

      <div>
        <div className="text-xl mt-7">Invite</div>
      </div>

      <div className="w-full rounded-3xl bg-content p-5">
        <div>
          <p className="text-center">Referral Link</p>
          <div className="flex gap-2 items-center my-4">
            <Input
              value={inviteUrl}
              placeholder="Connect Wallet And Generate Link"
              className="outline-0 bg-transparent text-sm text-center flex-1 rounded-full disabled:text-white"
              disabled
            />
            <Copy size={18} color="#fff" onClick={handleCopy} />
          </div>
          <div className="text-center text-[#777575] text-sm">
            {appInfo && appInfo.parentAddr && (
              <p>
                My referrer:
                {appInfo?.parentAddr?.replace(/^(.{12}).*(.{4})$/, "$1...$2")}
              </p>
            )}
          </div>
        </div>
      </div>
      <Records />
    </div>
  );
}

LaunchpadView.displayName = "LaunchpadView";
