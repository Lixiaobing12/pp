"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { SwapConfigItem, useSwapConfig } from "@/hooks/useSwapConfig";
import { fust_contract_config, router_contract_config, usdt_contract_config } from "@/lib/constanst";
import { cn } from "@/lib/utils";
import { atom, useAtom, useAtomValue, useSetAtom } from "jotai";
import { ChevronDown, Loader } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";
import { erc20Abi, formatEther, formatGwei, formatUnits, maxUint256, parseEther } from "viem";
import { useAccount, useBalance, useClient, useReadContract, useReadContracts, useWriteContract } from "wagmi";
import feedPriceAbi from '@/lib/abis/feedPrice.json';
import mainerAbi from '@/lib/abis/mainer.json';
import { waitForTransactionReceipt } from "viem/actions";
import { useToast } from "@/hooks/use-toast";
import BigNumber from "bignumber.js";
import { otherCoinValue, fustValue, otherCoinSelector, transferType } from "./common/store";

const Multiple: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ className }) => {
  const _transferType = useAtomValue(transferType);
  const { otherCoins } = useSwapConfig();
  const _fustValue = useAtomValue(fustValue);
  const [selector, setSelector] = useState<SwapConfigItem | undefined>(
    otherCoins[0]
  );
  const setOtherCoinSelectorItem = useSetAtom(otherCoinSelector);

  const account = useAccount();
  const [show, setShow] = useState(false);
  const { data: balances } = useReadContracts({
    contracts: otherCoins.map((coin) => ({
      address: coin.address as `0x${string}`,
      abi: erc20Abi,
      functionName: "balanceOf",
      args: [account.address],
    })),
    query: {
      enabled: account.isConnected && !!otherCoins.length,
    },
  });

  const { data: price }: any = useReadContract({
    address: selector?.chainlinkFeed as `0x${string}`,
    abi: feedPriceAbi,
    functionName: "latestAnswer",
    args: [],
    query: {
      enabled: account.isConnected && !!selector && !!selector?.chainlinkFeed,
      refetchInterval: 6000,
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

  const { data: balance } = useReadContract({
    address: selector?.address as `0x${string}`,
    abi: erc20Abi,
    functionName: "balanceOf",
    args: [account.address as `0x${string}`],
    query: {
      enabled: account.isConnected && !!selector,
    },
  });

  const { data: bnbBalance } = useBalance({ address: account?.address!, query: { enabled: account.isConnected } })

  const [amount, setAmount] = useAtom(otherCoinValue);

  const value = useMemo(() => {
    if (selector?.name === 'USDT') {
      return Number(amount);
    }
    return Number(amount) && price
      ? Number(amount) * Number(formatUnits(price, selector?.chainlinkFeedDecimals ?? 8))
      : 0;
  }, [amount, selector, price]);

  useEffect(() => {
    if (otherCoins.length && !selector) {
      setSelector(otherCoins[0]);
      setOtherCoinSelectorItem(otherCoins[0]);
    }
  }, [otherCoins, selector]);

  useEffect(() => {
    if (_transferType === 'Sell' && fustPrice && selector && Number(_fustValue)) {
      const coinPrice = selector.name !== 'USDT' ? Number(formatUnits(price, 8)) : 1;
      const amount = Number(_fustValue) * Number(formatEther(fustPrice)) / coinPrice;
      setAmount(amount.toFixed(8));
    } else if (!Number(_fustValue) && _transferType === 'Sell') {
      setAmount('');
    }
  }, [_transferType, fustPrice, _fustValue, price, selector])
  return (
    <div className={cn("w-full", className)}>
      <div className="flex items-center">
        <input
          value={amount}
          placeholder="0"
          className={cn("flex-1 outline-0 bg-transparent text-xl", { "text-[#ff7053] placeholder:text-[#ff7053]": _transferType === 'Buy' })}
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
          disabled={_transferType === 'Sell'}
        />
        <Dialog open={show} onOpenChange={setShow}>
          <DialogTrigger>
            <div className="flex items-center justify-center gap-1">
              <ChevronDown color="#6B7280" size={16} />
              <span className="text-lg">{selector?.symbol}</span>
              <Image
                src={selector?.icon ?? "/svg/logo.svg"}
                alt="icon"
                width={16}
                height={16}
              />
            </div>
          </DialogTrigger>
          <DialogContent className="bg-content w-[90vw] rounded-2xl border-0">
            <DialogHeader>
              <DialogTitle asChild>
                <div className={cn("flex items-center justify-start gap-2")}>
                  <Image
                    src={selector?.icon ?? "/svg/logo.svg"}
                    alt="icon"
                    width={20}
                    height={20}
                  />
                  <span>{selector?.symbol}</span>
                </div>
              </DialogTitle>
            </DialogHeader>
            <div className="flex flex-col">
              {otherCoins.map((coin, index) => (
                <div
                  className="flex flex-col after:w-full after:h-[1px] after:bg-[#77757530]"
                  key={coin.symbol}
                >
                  <div
                    className="flex items-center justify-between p-4 py-2 gap-2 active:bg-white/10 transition-colors ease-in-out duration-200 rounded-2xl"
                    onClick={() => {
                      setSelector(coin);
                      setOtherCoinSelectorItem(coin);
                      setShow(false);
                    }}
                  >
                    <Image src={coin.icon} alt="icon" width={22} height={22} />
                    <div>
                      <div>{coin.symbol}</div>
                      <div className="text-xs text-gray-500">{coin.name}</div>
                    </div>
                    <div className="flex-1 text-right text-sm">
                      {formatEther(BigInt((coin.symbol === 'BNB' ? bnbBalance?.value : balances?.[index]?.result) ?? 0))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </DialogContent>
        </Dialog>
      </div>
      <div className="flex justify-between items-center text-sm text-[#777575]">
        <div>${value.toFixed(2)}</div>
        <div className={cn("flex items-center gap-1 leading-none", { 'text-[#ff7053]': _transferType === 'Buy' })}>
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
          {Number(formatEther((selector?.symbol && selector.symbol === 'BNB' ? bnbBalance?.value : balance) ?? BigInt(0))).toFixed(4)}{" "}
          {selector?.symbol}
        </div>
      </div>
    </div>
  );
};

const Simple: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ className }) => {
  const { fust } = useSwapConfig();
  const account = useAccount();
  const [amount, setAmount] = useAtom(fustValue);
  const otherValue = useAtomValue(otherCoinValue);
  const otherSelector = useAtomValue(otherCoinSelector);
  const _transferType = useAtomValue(transferType);

  const { data: balance } = useReadContract({
    address: fust?.address as `0x${string}`,
    abi: erc20Abi,
    functionName: "balanceOf",
    args: [account?.address!],
    query: {
      enabled: account.isConnected && !!fust,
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

  const { data: otherPrice }: any = useReadContract({
    address: otherSelector?.chainlinkFeed as `0x${string}`,
    abi: feedPriceAbi,
    functionName: "latestAnswer",
    args: [],
    query: {
      enabled: account.isConnected && !!otherSelector && !!otherSelector?.chainlinkFeed,
    },
  });

  const value = useMemo(() => {
    return Number(amount) && fustPrice
      ? Number(amount) * Number(formatEther(fustPrice))
      : 0;
  }, [amount, fustPrice]);

  useEffect(() => {
    if (_transferType === 'Buy' && otherValue && fustPrice && otherSelector) {
      let OtherPrice
      let usdtAmount = 0
      if (otherSelector?.name !== 'USDT' && otherPrice) {
        OtherPrice = formatUnits(otherPrice, otherSelector?.chainlinkFeedDecimals ?? 8);
        usdtAmount = Number(otherValue) * Number(OtherPrice);
      } else {
        usdtAmount = Number(otherValue);
      }
      const fustAmount = Number(usdtAmount) / Number(formatEther(fustPrice));
      setAmount(fustAmount.toFixed(8));
    } else if (_transferType === 'Buy' && !Number(otherValue)) {
      setAmount('');
    }
  }, [otherPrice, otherValue, fustPrice, _transferType, otherSelector])

  return (
    <div className={cn("w-full", className)}>
      <div className="flex items-center">
        <input
          value={amount}
          placeholder="0"
          className={cn("flex-1 outline-0 bg-transparent text-xl", { "text-[#ff7053] placeholder:text-[#ff7053]": _transferType === 'Sell' })}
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
          disabled={_transferType === 'Buy'}
        />
        <div className="flex items-center justify-center gap-1">
          <span className="text-lg">{fust?.symbol}</span>
          <Image
            src={fust?.icon ?? "/svg/logo.svg"}
            alt="icon"
            width={16}
            height={16}
          />
        </div>
      </div>
      <div className="flex justify-between items-center text-sm text-[#777575]">
        <div>${value.toFixed(2)}</div>
        <div className={cn("flex items-center leading-none gap-1", { "text-[#ff7053]": _transferType === 'Sell' })}>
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
          {formatEther(balance ?? BigInt(0))} {fust?.symbol}
        </div>
      </div>
    </div>
  );
};

const Exchange: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ className }) => {
  const [transferTypeValue, setTransferTypeValue] = useAtom(transferType);
  function todo() {
    setTransferTypeValue(transferTypeValue === "Buy" ? "Sell" : "Buy");
  }
  return (
    <div className={cn("flex items-center after:w-36 after:h-[1px] after:bg-[#77757530] before:w-36 before:h-[1px] before:bg-[#77757530] my-4", className)}>
      <svg
        onClick={todo}
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 16 16"
        className={cn("size-5 transition-all duration-200", [
          transferTypeValue === "Buy" ? "rotate-90" : "rotate-[270deg]",
        ])}
      >
        <path
          fill="currentColor"
          d="M5.354 7.354a.5.5 0 0 1-.708 0l-2-2a.5.5 0 0 1 0-.707l2-2a.5.5 0 1 1 .708.707L4.207 4.5H13a.5.5 0 0 1 0 1H4.207l1.147 1.147a.5.5 0 0 1 0 .707m6 6 2-2a.5.5 0 0 0 0-.707l-2-2a.5.5 0 0 0-.708.707l1.147 1.146H3a.5.5 0 0 0 0 1h8.793l-1.147 1.146a.5.5 0 1 0 .708.708"
        ></path>
      </svg>
    </div>
  );
};
export default function View() {
  const [disabled, setDisabled] = useState(true);
  const _otherValue = useAtomValue(otherCoinValue);
  const _otherSelector = useAtomValue(otherCoinSelector);
  const _fustValue = useAtomValue(fustValue);
  const _transferTypeValue = useAtomValue(transferType);
  const account = useAccount();
  const { writeContractAsync } = useWriteContract();
  const [loading, setLoading] = useState(false);
  const clinet = useClient();
  const { toast } = useToast();

  const { data: allowance, refetch } = useReadContract({
    address: (_transferTypeValue === 'Buy' ? _otherSelector?.address! : fust_contract_config.address) as `0x${string}`,
    abi: erc20Abi,
    functionName: "allowance",
    args: [account?.address!, process.env.NEXT_PUBLIC_POSEIDON_MAINER as `0x${string}`],
    query: {
      enabled: !!Number(_otherValue) && !!_otherSelector && !!Number(_fustValue) && account.isConnected,
    }
  })

  const { data } = useReadContracts({
    contracts: [
      {
        address: fust_contract_config.address as `0x${string}`,
        abi: erc20Abi,
        functionName: "balanceOf",
        args: [account?.address!],
      },
      {
        address: _otherSelector?.address as `0x${string}`,
        abi: erc20Abi,
        functionName: "balanceOf",
        args: [account?.address!],
      },
    ],
    query: {
      enabled: !!Number(_otherValue) && !!_otherSelector && !!Number(_fustValue) && account.isConnected,
      refetchInterval: 6000,
    }
  });

  const { data: bnbBalance } = useBalance({ address: account?.address!, query: { enabled: account.isConnected } })

  const handleExchange = useCallback(async () => {
    if (loading) return;
    try {
      setLoading(true);
      if (_otherSelector?.symbol !== 'BNB' && allowance! < parseEther(_transferTypeValue === 'Buy' ? _otherValue : _fustValue)) {
        const hash1 = await writeContractAsync({
          address: (_transferTypeValue === 'Buy' ? _otherSelector?.address! : fust_contract_config.address) as `0x${string}`,
          abi: erc20Abi,
          functionName: "approve",
          args: [process.env.NEXT_PUBLIC_POSEIDON_MAINER as `0x${string}`, _transferTypeValue === 'Buy' ? parseEther(_otherValue) : maxUint256],
        });
        await waitForTransactionReceipt(clinet!, { hash: hash1 });
      }
      const hash = await writeContractAsync({
        address: process.env.NEXT_PUBLIC_POSEIDON_MAINER as `0x${string}`,
        abi: mainerAbi,
        functionName: "swap",
        args: [
          _transferTypeValue === 'Buy' ? _otherSelector?.address! : fust_contract_config.address as `0x${string}`,
          _transferTypeValue === 'Buy' ? fust_contract_config.address as `0x${string}` : _otherSelector?.address!,
          _transferTypeValue === 'Buy' ? parseEther(_otherValue) : parseEther(_fustValue),
        ],
        value: _transferTypeValue === 'Buy' && _otherSelector?.symbol === 'BNB' ? parseEther(_otherValue) : BigInt(0),
      });
      await waitForTransactionReceipt(clinet!, { hash });
      refetch()
      setLoading(false);
      toast({
        title: 'Swap Success',
        description: 'Swap success, please check your wallet',
        duration: 1500,
      })
    } catch (error) {
      refetch()
      console.log(error)
      toast({
        title: 'Swap Failed',
        description: 'Swap failed, please try again later',
        duration: 1500,
        variant: "destructive"
      })
      setLoading(false);
    }
  }, [writeContractAsync, loading, setLoading, _otherValue, _fustValue, _transferTypeValue, _otherSelector, allowance, bnbBalance])


  const { data: price }: any = useReadContract({
    address: _otherSelector?.chainlinkFeed as `0x${string}`,
    abi: feedPriceAbi,
    functionName: "latestAnswer",
    args: [],
    query: {
      enabled: account.isConnected && !!_otherSelector && !!_otherSelector?.chainlinkFeed,
      refetchInterval: 6000,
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

  const rate = useMemo(() => {
    if (_otherSelector?.symbol === 'USDT') return 1;
    if (!price || !fustPrice) return 0;

    if (price && fustPrice) {
      if (_otherSelector && price && fustPrice) {
        const formattedPrice = new BigNumber(formatUnits(price, _otherSelector.chainlinkFeedDecimals ?? 8));
        const formattedFustPrice = new BigNumber(formatEther(fustPrice));
        const conversionRate = formattedFustPrice.dividedBy(formattedPrice).toFixed(8);
        return conversionRate;
      }
      return BigNumber(Number(fustPrice) / Number(price)).toFixed(8);
    }
  }, [_otherSelector, price, fustPrice])

  useEffect(() => {
    if (data && data.length === 2 && Number(_otherValue) && Number(_fustValue) && bnbBalance) {
      const fustBalance = data[0]?.result!;
      const otherBalance = _otherSelector?.symbol === 'BNB' ? bnbBalance?.value! : data[1]?.result!;

      if (_transferTypeValue === 'Buy' && otherBalance >= parseEther(_otherValue)) {
        setDisabled(false);
      } else if (_transferTypeValue === 'Buy' && otherBalance < parseEther(_otherValue)) {
        setDisabled(true);
      }

      if (_transferTypeValue === 'Sell' && fustBalance >= parseEther(_fustValue)) {
        setDisabled(false);
      } else if (_transferTypeValue === 'Sell' && fustBalance < parseEther(_fustValue)) {
        setDisabled(true);
      }
    } else {
      setDisabled(true);
    }
  }, [_otherValue, _otherSelector, _fustValue, _transferTypeValue, data, bnbBalance])

  return (
    <div className="flex flex-col h-[75vh] space-y-2 pb-10">
      <div className="bg-content rounded-2xl p-4">
        <div className="flex flex-col items-center justify-center">
          <Simple className={cn([_transferTypeValue === 'Buy' ? 'order-3' : 'order-1'])} />
          <Exchange className="order-2" />
          <Multiple className={cn([_transferTypeValue === 'Buy' ? ' order-1' : 'order-3'])} />
        </div>
      </div>

      <div className="bg-content rounded-2xl p-4">
        <div className="flex items-center justify-between mb-4">
          <span className="text-[#777575]">Rate</span>
          <span className="text-[#777575]">1 FUST ≈ <span className="text-white">{rate}{_otherSelector?.symbol}</span></span>
        </div>

        <div className="flex items-center justify-between mb-4">
          <span className="text-[#777575]">Route</span>
          <span className="">{
            _transferTypeValue === 'Buy' ? `${_otherSelector?.symbol} -> FUST` : `FUST -> ${_otherSelector?.symbol}`
          }</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-[#777575]">Slippage</span>
          <span className="">5%</span>
        </div>
      </div>

      <Button className="fixed bottom-20 right-4 left-4 h-12 rounded-xl bg-[#ec502c] active:bg-[#ec502c] hover:bg-[#ec502c]" disabled={disabled} onClick={handleExchange}>
        {loading ? <Loader className="mr-2 h-4 w-4 animate-spin" /> : 'Swap'}
      </Button>
    </div>
  );
}
View.displayName = "SwapView";
