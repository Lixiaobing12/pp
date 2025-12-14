"use clinet";

import { cva } from "class-variance-authority";
import { useMemo, useState } from "react";
import useSWR from "swr";
import dayjs from "dayjs";

const tabClass = cva(
  "text-lg p-[0_8px_12px] transition-colors duration-300 ease-in-out cursor-pointer hover:text-white",
  {
    variants: {
      state: {
        active: "text-white",
        inactive: "text-[#777575]",
      },
    },
    defaultVariants: {
      state: "inactive",
    },
  }
);
export const Records = () => {
  const [tab, setTab] = useState<"Invitations" | "Orders" | "Rewards">(
    "Invitations"
  );

  const { data: orderList } = useSWR(
    "/web/poseidonPresalePurchased/getPoseidonPresalePurchasedList",
    (url) =>
      fetch(url, {
        method: "POST",
        headers: {
          "x-token": localStorage.getItem("token")!,
        },
        body: JSON.stringify({
          page: 1,
          pageSize: 99,
        }),
      }).then((res) => res.json())
  );

  const { data: rewardsList } = useSWR(
    "/web/poseidonPresaleReward/getPoseidonPresaleRewardList",
    (url) =>
      fetch(url, {
        method: "POST",
        headers: {
          "x-token": localStorage.getItem("token")!,
        },
        body: JSON.stringify({
          page: 1,
          pageSize: 99,
        }),
      }).then((res) => res.json())
  );

  const { data: invitationList } = useSWR(
    "/web/appUser/getAllSubordinates",
    (url) =>
      fetch(url, {
        method: "POST",
        headers: {
          "x-token": localStorage.getItem("token")!,
        },
        body: JSON.stringify({
          page: 1,
          pageSize: 99,
        }),
      }).then((res) => res.json())
  );

  const data = useMemo(() => {
    switch (tab) {
      case "Invitations":
        return invitationList?.data?.list ?? [];
      case "Orders":
        return orderList?.data?.list ?? [];
      case "Rewards":
        return rewardsList?.data?.list ?? [];
      default:
        return [];
    }
  }, [orderList, rewardsList, invitationList, tab]);
  return (
    <div>
      <div className="flex items-center mt-4">
        <span
          className={tabClass({
            state: tab === "Invitations" ? "active" : "inactive",
          })}
          onClick={() => setTab("Invitations")}
        >
          Invitations
        </span>
        <span
          className={tabClass({
            state: tab === "Orders" ? "active" : "inactive",
          })}
          onClick={() => setTab("Orders")}
        >
          Orders
        </span>

        <span
          className={tabClass({
            state: tab === "Rewards" ? "active" : "inactive",
          })}
          onClick={() => setTab("Rewards")}
        >
          Rewards
        </span>
      </div>

      <div className="bg-content rounded-xl p-4">
        {data.length ? (
          <div className="space-y-6">
            {data.map((item: any, index: number) => (
              <div key={index}>
                {tab === "Invitations" ? (
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <div className="text-[#777575]">Wallet</div>
                      <div>
                        {item.userAddr.replace(/^(.{6}).*(.{4})$/, "$1...$2")}
                      </div>
                    </div>

                    <div>
                      <div className="text-[#777575]">Performance</div>
                      <div className="text-[#ec502c]">
                        {item.selfhash.toFixed(4)} U
                      </div>
                    </div>

                    <div>
                      <div className="text-[#777575]">Invite time</div>
                      <div>{dayjs(item.CreatedAt).format("MMM DD, YYYY")}</div>
                    </div>
                  </div>
                ) : tab === "Orders" ? (
                  <div className="grid grid-cols-5 text-sm">
                    <div className="">
                      <div className="text-[#777575]">Type</div>
                      <div>{item.pid === 1 ? "Box" : "IPOS NFT"}</div>
                    </div>
                    <div className="text-center">
                      <div className="text-[#777575]">Quantity</div>
                      <div>{item.quantity}</div>
                    </div>
                    <div className="text-center">
                      <div className="text-[#777575]">Cost</div>
                      <div className="text-[#ec502c]">
                        {item.price * item.quantity} U
                      </div>
                    </div>
                    <div className="col-span-2">
                      <div className="text-[#777575]">Time</div>
                      <div>
                        {dayjs(item.purchasedAt).format("MMM DD, YYYY")}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-5 text-sm">
                    <div className="col-span-2">
                      <div className="text-[#777575]">Source Wallet</div>
                      <div>
                        {item.inviterAddr.replace(
                          /^(.{6}).*(.{4})$/,
                          "$1...$2"
                        )}
                      </div>
                    </div>
                    <div className="text-left">
                      <div className="text-[#777575]">Quantity</div>
                      <div className="text-[#ec502c]">{item.totalReward} U</div>
                    </div>
                    <div className="col-span-2">
                      <div className="text-[#777575]">Time</div>
                      <div>{dayjs(item.rewardAt).format("MMM DD, YYYY")}</div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center text-lg text-[#777575] flex flex-col items-center justify-center">
            <svg
              className="icon"
              viewBox="0 0 1566 1024"
              version="1.1"
              xmlns="http://www.w3.org/2000/svg"
              p-id="2601"
              width="80"
              height="80"
            >
              <path
                d="M156.661991 699.757959h21.096999a10.443999 10.443999 0 0 1 10.235999 10.443999c0 5.765-4.491 10.443999-10.235999 10.444h-21.096999v21.097999a10.443999 10.443999 0 0 1-10.444 10.234999 10.276999 10.276999 0 0 1-10.443999-10.234999v-21.097999h-21.096999a10.443999 10.443999 0 0 1-10.234999-10.444c0-5.765 4.49-10.443999 10.234999-10.443999h21.096999v-21.096999a10.443999 10.443999 0 0 1 10.443999-10.234999c5.765 0 10.443999 4.49 10.444 10.234999v21.096999z m1378.627919-83.552995v-21.096999a10.276999 10.276999 0 0 0-10.443999-10.234999 10.443999 10.443999 0 0 0-10.444 10.234999v21.096999h-21.096998a10.276999 10.276999 0 0 0-10.235 10.443999c0 5.598 4.595 10.443999 10.235 10.444h21.096998v21.096998c0 5.745 4.679 10.235999 10.444 10.236a10.443999 10.443999 0 0 0 10.443999-10.236v-21.096998h21.097999c5.744 0 10.234999-4.679 10.234999-10.444a10.443999 10.443999 0 0 0-10.234999-10.443999h-21.097999zM776.459955 960.861944H250.596985a20.804999 20.804999 0 0 1-20.825998-20.887999c0-11.529999 9.462999-20.889999 20.825998-20.889999h94.727995a83.009995 83.009995 0 0 1-11.112-41.670997v-605.969965a83.489995 83.489995 0 0 1 83.636996-83.447995h62.580996v-20.992999a83.489995 83.489995 0 0 1 83.636995-83.448995h501.151971a83.448995 83.448995 0 0 1 83.636995 83.448995v605.969965c0 15.184999-4.053 29.409998-11.134 41.671997h115.553994c11.551999 0 20.909999 9.273999 20.909998 20.887999 0 11.529999-9.295999 20.887999-20.889998 20.887999h-250.659986v20.992999c0 15.185999-4.051 29.409998-11.131999 41.671997h11.195999c11.488999 0 20.825999 9.274999 20.825999 20.888999 0 11.529999-9.462999 20.887999-20.825999 20.887999H892.807948a41.657998 41.657998 0 0 1-6.413 50.862997 41.671998 41.671998 0 0 1-59.071996 0l-50.862997-50.862997z m76.367995-41.776998h66.423996c22.977999 0 41.609998-18.589999 41.609998-41.879997V270.459984c0-22.559999-18.047999-40.689998-40.313998-40.689997H416.303976c-22.266999 0-40.314998 18.213999-40.314998 40.689997v606.741965c0 23.123999 18.799999 41.879998 41.589998 41.879997h317.083981l-10.736999-10.755999a41.692998 41.692998 0 0 1-10.862-40.376998l-19.718999-19.739999a146.259991 146.259991 0 0 1-190.980988-220.516987 146.217991 146.217991 0 0 1 220.517987 190.980989l19.738998 19.739999a41.629998 41.629998 0 0 1 40.376998 10.839999l69.829996 69.829996z m149.809991-104.440994h62.852997a41.796998 41.796998 0 0 0 41.589997-41.776997v-605.759965c0-23.144999-18.632999-41.776998-41.589997-41.776997H563.774967a41.796998 41.796998 0 0 0-41.566998 41.775997v20.888999h396.793977a83.448995 83.448995 0 0 1 83.636995 83.448995v543.199968zM266.326984 46.998997h31.122999c8.773999 0 15.875999 6.955 15.875999 15.665999 0 8.647999-7.102 15.665999-15.875999 15.665999h-31.122999v31.123999c0 8.772999-6.956 15.874999-15.665999 15.874999a15.769999 15.769999 0 0 1-15.666999-15.874999V78.329995H203.869988a15.728999 15.728999 0 0 1-15.874999-15.665999c0-8.647999 7.102-15.665999 15.874999-15.665999h31.122998V15.874999C234.992986 7.102 241.949986 0 250.659985 0c8.646999 0 15.665999 7.102 15.665999 15.874999V46.999997zM20.887999 939.973945c0-11.529999 9.462999-20.889999 20.825999-20.889999h125.454992c11.488999 0 20.825999 9.275999 20.825999 20.889999 0 11.529999-9.462999 20.887999-20.825999 20.887999H41.713998a20.804999 20.804999 0 0 1-20.825999-20.887999z m658.733961-135.021992A104.441994 104.441994 0 1 0 531.899969 657.229961a104.441994 104.441994 0 0 0 147.721991 147.721992z m-220.079987-491.626971a20.887999 20.887999 0 0 1 20.867999-20.888999h229.791986a20.887999 20.887999 0 1 1 0 41.776997H480.430972a20.825999 20.825999 0 0 1-20.887999-20.887998z m0 104.440994c0-11.529999 9.295999-20.887999 20.742999-20.887999H814.789952c11.446999 0 20.741999 9.273999 20.741999 20.887999 0 11.529999-9.294999 20.887999-20.741999 20.887998H480.284972a20.762999 20.762999 0 0 1-20.741999-20.887998z m0 104.441993c0-11.529999 9.316999-20.888999 20.846999-20.888998h146.301991c11.509999 0 20.845999 9.274999 20.845999 20.888998 0 11.529999-9.315999 20.887999-20.845999 20.887999H480.388972a20.804999 20.804999 0 0 1-20.845999-20.887999zM62.665996 396.877977a62.664996 62.664996 0 1 1 0-125.329993 62.664996 62.664996 0 0 1 0 125.329993z m0-31.332998a31.331998 31.331998 0 1 0 0-62.664997 31.331998 31.331998 0 0 0 0 62.664997z m1295.074924-93.996995a62.664996 62.664996 0 1 1 0-125.329993 62.664996 62.664996 0 0 1 0 125.329993z m0-31.332998a31.331998 31.331998 0 1 0 0-62.663996 31.331998 31.331998 0 0 0 0 62.663996z"
                p-id="2602"
                fill="#bfbfbf"
              ></path>
            </svg>
            <div>no data</div>
          </div>
        )}
      </div>
    </div>
  );
};
