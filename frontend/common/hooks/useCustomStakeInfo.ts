import { useEffect, useState } from "react"
import { useAccount } from "wagmi"

type UserStakeInfo = {
    /** 债券 */
    "totalBondStake": number
    /** 合约 */
    "totalContractStake": number
    /** 期权 */
    "totalOptionStake": number
}

export const useCustomStakeInfo = () => {

    const [userStakeInfo, setUserStakeInfo] = useState<UserStakeInfo>()
    const account = useAccount();

    useEffect(() => {
        if (account.isConnected) {
            const token = localStorage.getItem('token');
            if (token) {
                fetch('/web/poseidonStakeOrder/findPoseidonStakeOrderByUserAddr', {
                    method: 'POST',
                    headers: {
                        'x-token': token
                    }
                }).then(res => res.json())
                    .then(res => {
                        if (!res.code) {
                            setUserStakeInfo(res.data);
                        }
                    })
            }
        }
    }, [account])
    return { userStakeInfo }
}