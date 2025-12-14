"use client";
import React, { useState, useEffect, useCallback } from "react";
import MaxCard from "@/components/FlexMaxWidthCard";
import Image from "next/image";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { usePathname, useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useAccount, useSignMessage } from "wagmi";
import { useAppInfo } from "@/hooks/useAppInfo";
import useSWR from "swr";

const LayoutHeader = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const [toggleItem, setToggleItem] = useState("/");
  const navigate = useRouter();
  const { toast } = useToast();
  const [price, setPrice] = useState(0);
  const account = useAccount();
  const { signMessageAsync } = useSignMessage();
  const [appInfo, setAppInfo] = useAppInfo();

  /** TODO: navigate to page when click on toggle group item */
  const handleToggleGroupItemClick = (value: string) => {
    if (value === "" || value === "/" || value === "/launched") {
      navigate.push(value);
    } else {
      toast({
        title: "Coming soon!",
      });
    }
  };

  const { data } = useSWR(appInfo ? '/web/appUser/userInfo' : null, url => {
    return fetch(url, {
      method: "POST",
      headers: {
        'x-token': localStorage.getItem('token') || ''
      }
    }).then(res => res.json())
  }, {
    refreshInterval: 5000
  });
  
  useEffect(() => {
    if (data) {
      if (data.code === 0 && data.data.userInfo) {
        setAppInfo(data.data.userInfo)
      }
    }
  }, [data])
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const params = window.location.search;
    if (params.includes("code")) {
      // setReferralCode(params.split("=")[1]);
    }
    setToggleItem(pathname);
  }, [pathname]);

  useEffect(() => {
    if (account.isConnected) {
      const message = "Login to our awesome app";
      signMessageAsync({ message }).then((result) => {
        console.log(result);
        fetch("/web/appUser/login", {
          method: "POST",
          body: JSON.stringify({
            address: account.address,
            signature: result,
            message,
          }),
        })
          .then((res) => res.json())
          .then((data) => {
            window.localStorage.setItem("token", data.data.token);
            setAppInfo(data.data.user);
          });
      });
    }
  }, [account]);
  return (
    <div className="w-full h-16 lg:h-[80px] bg-transparent bg-black">
      <MaxCard className="w-full h-full flex justify-between items-center bg-transparent px-4 lg:px-10">
        <div className="flex items-center gap-14">
          <Link href="/">
            <div className="flex items-center gap-2">
              <div className="relative w-8 aspect-square">
                <Image
                  alt="logo"
                  src="/svg/logo.svg"
                  fill
                  style={{ objectFit: "contain" }}
                />
              </div>
              <span className="text-white hidden md:block text-xl">
                Poseidon
              </span>
            </div>
          </Link>

          <div className="hidden md:block">
            <ToggleGroup
              type="single"
              dir="ltr"
              value={pathname}
              onValueChange={(value) => handleToggleGroupItemClick(value)}
            >
              <ToggleGroupItem value="/" variant={"text"}>
                Home
              </ToggleGroupItem>
              <ToggleGroupItem value="/donata" variant={"text"}>
                Donata
              </ToggleGroupItem>
              <ToggleGroupItem value="/swap" variant={"text"}>
                Swap
              </ToggleGroupItem>
              <ToggleGroupItem value="/pools" variant={"text"}>
                Pools
              </ToggleGroupItem>
              <ToggleGroupItem value="/stake" variant={"text"}>
                Stake
              </ToggleGroupItem>
              <ToggleGroupItem value="/portfolio" variant={"text"}>
                Portfolio
              </ToggleGroupItem>
            </ToggleGroup>
          </div>
        </div>
        <div>
          <div className="hidden md:flex items-center gap-2">
            <Image
              src="/poseidon/logo.gif"
              alt="logo"
              width={30}
              height={30}
              className="rounded-full border border-[#ffffff40]"
            />
            <span>${price.toFixed(2)}</span>
          </div>
          {/* <ConnectButton chainStatus="none" /> */}
          <ConnectButton.Custom>
            {({
              account,
              chain,
              openAccountModal,
              openChainModal,
              openConnectModal,
              authenticationStatus,
              mounted,
            }) => {
              const ready = mounted && authenticationStatus !== "loading";
              const connected =
                ready &&
                account &&
                chain &&
                (!authenticationStatus ||
                  authenticationStatus === "authenticated");

              return (
                <div
                  {...(!ready && {
                    "aria-hidden": true,
                    style: {
                      opacity: 0,
                      pointerEvents: "none",
                      userSelect: "none",
                    },
                  })}
                >
                  {(() => {
                    if (!connected) {
                      return (
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              // onClick={openConnectModal}
                              type="button"
                              className="bg-[#1e1e1e] text-[#ec502c] flex px-3 py-2.5 text-sm rounded-xl items-center gap-2 active:scale-95 transition-all duration-300 ease-in-out"
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                stroke="transparent"
                                viewBox="0 0 20 20"
                                className="size-5 w-auto stroke-[--text-white] text-button-primary"
                              >
                                <path
                                  fill="currentColor"
                                  fillRule="evenodd"
                                  stroke="none"
                                  d="M4.869 2.45a3.344 3.344 0 0 0-2.884 3.748l.892 6.839a3.344 3.344 0 0 0 3.748 2.883l8.91-1.161a3.344 3.344 0 0 0 2.884-3.748l-.891-6.839a3.344 3.344 0 0 0-3.748-2.884zm8.705 5.75a2.599 2.599 0 1 0 .672 5.155l.173-.023a2.599 2.599 0 0 0-.671-5.154z"
                                  clipRule="evenodd"
                                  opacity=".3"
                                ></path>
                                <path
                                  fill="currentColor"
                                  fillRule="evenodd"
                                  stroke="none"
                                  d="M4.686 2.681A3.856 3.856 0 0 0 .83 6.538v7.953a3.856 3.856 0 0 0 3.856 3.857H15.05a3.856 3.856 0 0 0 3.856-3.857V6.538A3.856 3.856 0 0 0 15.05 2.68zm8.797 6.026a1.808 1.808 0 0 0 0 3.615h1.205a1.808 1.808 0 0 0 0-3.615z"
                                  clipRule="evenodd"
                                ></path>
                                <rect
                                  width="3.013"
                                  height="1.808"
                                  x="12.584"
                                  y="9.61"
                                  stroke="inherit"
                                  strokeWidth="1.808"
                                  rx=".904"
                                ></rect>
                              </svg>
                              <span className="leading-none">
                                Connect Wallet
                              </span>
                            </Button>
                          </DropdownMenuTrigger>

                          <DropdownMenuContent className="bg-[#1e1e1e] border-0 rounded-2xl text-white">
                            <DropdownMenuLabel>
                              <div className="flex items-center gap-2 text-sm">
                                <Image
                                  src="/poseidon/icon_bsc.png"
                                  alt="bsc"
                                  width={24}
                                  height={24}
                                />
                                BNB Smart Chain
                              </div>
                            </DropdownMenuLabel>
                            <DropdownMenuGroup>
                              <DropdownMenuItem>
                                <Button
                                  onClick={openConnectModal}
                                  className="w-full bg-[#ffffff20] rounded-xl text-sm"
                                >
                                  Connect Wallet
                                </Button>
                              </DropdownMenuItem>
                            </DropdownMenuGroup>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      );
                    }

                    if (chain.unsupported) {
                      return (
                        <button
                          onClick={openChainModal}
                          type="button"
                          className="bg-[#1e1e1e] text-[#ec502c] flex px-3 py-2.5 text-sm rounded-xl items-center gap-2 active:scale-95 transition-all duration-300 ease-in-out"
                        >
                          Wrong network
                        </button>
                      );
                    }

                    return (
                      <div style={{ display: "flex", gap: 12 }}>
                        <button
                          onClick={openAccountModal}
                          type="button"
                          className="bg-[#1e1e1e] text-[#ffffff60] flex px-3 py-2.5 text-sm rounded-xl items-center gap-2"
                        >
                          <span className="text-[#ec502c]">$0</span>
                          {account.displayName}
                        </button>
                      </div>
                    );
                  })()}
                </div>
              );
            }}
          </ConnectButton.Custom>
        </div>
      </MaxCard>
    </div>
  );
};

export default LayoutHeader;
