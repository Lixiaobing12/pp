import { Suspense } from "react";
import StakeFustPage from "./StakeFustPage";

export default function StakeFust() {

    return (
        <Suspense fallback={<div>Loading...</div>}>
            <StakeFustPage />
        </Suspense>
    )
}