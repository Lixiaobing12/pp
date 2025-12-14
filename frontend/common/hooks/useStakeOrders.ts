import { useAppInfo } from "@/hooks/useAppInfo"
import { useAtom, useSetAtom } from "jotai";
import { useEffect } from "react"
import { ordersStoreAtom } from "../store";

export const useStakeOrders = (params: any = {}) => {
    const [userInfo] = useAppInfo();
    const [orderslist, setOrdersList] = useAtom(ordersStoreAtom)

    useEffect(() => {
        if (userInfo) {
            fetch('/web/poseidonStakeOrder/getPoseidonStakeOrderList', {
                method: 'POST',
                headers: {
                    'x-token': localStorage.getItem('token')!
                },
                body: JSON.stringify({
                    page: 1,
                    pageSize: 99,
                    userAddr: userInfo.userAddr,
                    ...params
                })
            })
                .then(res => res.json())
                .then(res => {
                    setOrdersList(res.data.list)
                })
        }
    }, [userInfo]);

    return { orderslist }
}