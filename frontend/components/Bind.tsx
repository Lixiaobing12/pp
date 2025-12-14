"use client";
import { config } from "@/config/wagmi.config";
import { invite_contract_config } from "@/lib/constanst";
import { useEffect, useState } from "react";
import useSWR from "swr";
import { zeroAddress } from "viem";
import {
  useAccount,
  useClient,
  useReadContract,
  useWriteContract,
} from "wagmi";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Loader } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { waitForTransactionReceipt } from "viem/actions";

export default function Bind() {
  const [code, setCode] = useState<string>("");
  const [openBindModal, setOpenBindModal] = useState(false);
  const account = useAccount();
  const { writeContract, isPending, writeContractAsync } = useWriteContract();
  const { toast } = useToast();
  const clinet = useClient();
  const [loading, setLoading] = useState(false);

  const { data: parent } = useReadContract({
    ...invite_contract_config,
    functionName: "getInviter",
    args: [account.address!],
    query: {
      enabled: account.isConnected,
    },
  });
  const handleBind = async () => {
    if (code) {
      try {
        setLoading(true);
        const userInfo = await fetch("/web/appUser/userInfoByCode", {
          method: "POST",
          headers: {
            "x-token": localStorage.getItem("token")!,
          },
          body: JSON.stringify({
            userCode: code,
          }),
        }).then((res) => res.json());

        if (userInfo && userInfo.data) {
          const hash = await writeContractAsync({
            ...invite_contract_config,
            functionName: "invite",
            args: [userInfo.data.userInfo.userAddr as `0x${string}`],
          });
          await waitForTransactionReceipt(clinet!, { hash });
          setLoading(false);
          toast({
            title: "Binding",
            description: "Binding your account, please wait for confirmation",
            duration: 1500,
          });
          setOpenBindModal(false);
        }
      } catch (err) {
        toast({
          title: "Error",
          description: "Failed to bind your account, please try again later",
          duration: 1500,
        });
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    if (parent && parent === zeroAddress) {
      setOpenBindModal(true);
    }
  }, [parent]);
  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    const code = searchParams.get("code");
    code && setCode(code);
  }, []);
  return (
    <Dialog open={openBindModal}>
      <DialogPortal>
        <DialogContent
          className="w-[80vw] rounded-2xl bg-content p-4 border-0"
          CloseRender={<></>}
        >
          <DialogHeader>
            <DialogTitle>Bind</DialogTitle>
          </DialogHeader>
          <div>
            <Input
              value={code}
              readOnly
              disabled
              placeholder="use invite link to bind"
              className="text-sm rounded-full border-[#7b7b7b] bg-transparent"
            />
            <Button
              className="bg-[#ec502c] text-white py-2 px-4 rounded-2xl w-full transition-all duration-300 ease-in-out active:scale-95 mt-6 hover:bg-[#ec502c]"
              onClick={handleBind}
              disabled={loading}
            >
              {loading ? (
                <Loader className="animate-spin" size={22} />
              ) : (
                "Confirm"
              )}
            </Button>
          </div>
        </DialogContent>
      </DialogPortal>
    </Dialog>
  );
}

Bind.displayName = "Bind";
