'use client';

import { useAppInfo } from "@/hooks/useAppInfo";
import { useEffect, useState } from "react";
import { Dialog, DialogClose, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Button } from "./ui/button";
import { useToast } from "@/hooks/use-toast";

export default function Signin() {
    const [appInfo] = useAppInfo();
    const [open, setOpen] = useState(false);
    const { toast } = useToast();


    const handleCheckIn = async () => {
        setOpen(false);
        toast({
            title: "Check-in Success",
        })
        fetch('/web/appUser/signIn', {
            method: "POST",
            headers: { 'x-token': localStorage.getItem('token') || '' }
        }).then(res => res.json())
    }

    useEffect(() => {
        if (appInfo && appInfo.parentAddr) {
            fetch("/web/appUser/isUserSignIn", {
                method: "POST",
                headers: { 'x-token': localStorage.getItem('token') || '' }
            }).then(res => res.json())
                .then(res => {
                    if (res.code === 0 && res.data && res.data.isAllowSignIn) {
                        setOpen(true)
                    }
                })
        }
    }, [appInfo, setOpen])
    return (
        <Dialog open={open}>
            <DialogTrigger />
            <DialogContent className="w-[80vw] bg-transparent p-0 border-0" CloseRender={<></>}>
                <DialogHeader><DialogTitle /></DialogHeader>
                <div className="w-full h-full bg-slate-400/30 rounded-3xl p-4 text-center border-2 border-white/60">
                    <div style={{ background: 'linear-gradient(to right, #6a11cb, #2575fc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', fontSize: '45px', marginBottom: "28px" }}>Check-in</div>

                    <Button className="w-2/3 rounded-full bg-[#6a11cb] mb-6" onClick={handleCheckIn}>Check-in</Button>

                    <p className="text-xs text-[#fff]">Sign in once to reward contribution value (TV) 100 points, if you spend 10,000 points, exchange for a golden magic box, open the magic box and mint 40 $POS</p>
                </div>
            </DialogContent>
        </Dialog>
    )
}