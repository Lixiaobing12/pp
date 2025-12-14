import { useAtom } from "jotai";
import { useEffect, useState } from "react";
import { StakeCommonInfo, StakeType, StakeTypeItemInfo, stakeTypeItemStoreAtom, stakeTypeRecordStoreAtom } from "../store";

export const useTodayActiveStake = () => {
    const [stakeCommonInfo, setStakeCommonInfo] = useAtom(stakeTypeItemStoreAtom)
    const [stakeTypeRecord, setStakeTypeRecord] = useAtom(stakeTypeRecordStoreAtom)

    useEffect(() => {
        fetch("/web/poseidonStakeConfig/getPoseidonStakeConfigList", {
            method: "POST",
            headers: {
                "x-token": localStorage.getItem("token")!,
            },
            body: JSON.stringify({
                page: 1,
                pageSize: 10,
            }),
        })
            .then((res) => res.json())
            .then((res) => {
                if (!res.code && res?.data?.list?.length) {
                    setStakeCommonInfo(res.data.list);
                    for (const key in stakeTypeRecord) {
                        stakeTypeRecord[key as unknown as StakeType].todayActive = res.data.list.find((item: StakeCommonInfo) => item.stakeType === key as unknown as StakeType)?.open
                    }
                    setStakeTypeRecord(stakeTypeRecord);
                }
            });
    }, []);
    return { stakeCommonInfo, stakeTypeRecord };
};
