'use client';

import { useStakeOrders } from "@/common/hooks/useStakeOrders";
import dayjs from "dayjs";

export default function Orders() {
    const { orderslist } = useStakeOrders();
    return (
        <div>
            <div>Orders</div>
            <div className="grid grid-cols-3 text-sm text-[#77757a] my-4">
                <div>Stake Type</div>
                <div>Amount</div>
                <div>Stake time</div>
            </div>
            {
                orderslist.map((order, index) => (
                    <div className="grid grid-cols-3 mb-3 text-sm border-b border-[#e5e5e520] pb-2" key={index}>
                        <div> {order.stakeType === '0' ? 'Contract' : order.stakeType === '1' ? 'Bond' : 'Option'} </div>
                        <div className="text-[#ec502c]"> {Number(order.stakeAmount).toFixed(2)} FUST</div>
                        <div> {dayjs(order.stakeAt).format("MMM DD, HH:mm")} </div>
                    </div>
                ))
            }
        </div>
    )
}