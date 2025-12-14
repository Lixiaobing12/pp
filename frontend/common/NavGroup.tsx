"use client";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { cva } from "class-variance-authority";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useTodayActiveStake } from "./hooks/useTodayActiveStake";
import { StakeType, StakeTypeItemInfo } from "./store";
import Image from "next/image";
import { useAtom } from "jotai";
import { lastActiveStakeTypeStoreAtom } from "./store";

const navItemClass = cva(
  "flex flex-col items-center justify-center text-xs gap-0.5 my-1",
  {
    variants: {
      state: {
        active: "text-[#ec502c]",
        inactive: "text-[#777575]",
      },
    },
    defaultVariants: {
      state: "inactive",
    },
  }
);

type NavItemProps = {
  todayActive?: boolean;
  path?: string;
  label: string;
  icon: React.ReactNode;
  onClick?: () => void;
};
const NavStakeItem = ({
  todayActive = false,
  path,
  label,
  icon,
  onClick,
}: NavItemProps) => {
  const pathname = usePathname();
  return todayActive ? (
    <div
      className={navItemClass({
        state: pathname === path ? "active" : "inactive",
      })}
      onClick={onClick}
    >
      {icon}
      <span>{label}</span>
    </div>
  ) : (
    <div className="flex justify-between items-center text-[#777575]">
      <div className="flex items-center gap-1">
        {icon}
        <span>{label}</span>
      </div>
      <div className="text-white bg-[#ec502c] rounded-full text-xs px-2 py-1">
        Not available
      </div>
    </div>
  );
};


const OtherNavStakeItem = ({
  todayActive = false,
  path,
  label,
  icon,
  onClick,
}: NavItemProps) => {
  const pathname = usePathname();
  return (
    todayActive ? (
      <div
        className={cn(navItemClass({
          state: pathname === path ? "active" : "inactive",
        }))}
        onClick={onClick}
      >
        <div className="flex items-center gap-1 justify-start w-full">
          <span>{icon}</span>
          <span>{label}</span>
        </div>
      </div>
    ) : (
      <div className="flex justify-between items-center text-[#777575]">
        <div className="flex items-center gap-1">
          {icon}
          <span>{label}</span>
        </div>
        <div className="text-white bg-[#ec502c] rounded-full text-xs px-2 py-1">
          Not available
        </div>
      </div>
    )
  )
};

const NavGroup = () => {
  const pathname = usePathname();
  const navigate = useRouter();
  const [open, setOpen] = useState(false);
  const { stakeTypeRecord } = useTodayActiveStake();
  const [lastActiveStakeType, setLastActiveStakeType] = useAtom(lastActiveStakeTypeStoreAtom);
  const handleToggleGroupItemClick = (value: string) => {
    if (pathname !== value) {
      navigate.push(value);
    }
  };

  const isStakePage = useMemo(() => {
    return pathname === "/stake" || pathname === "/portfolio" || pathname === "/pools";
  }, [pathname]);

  const getIconByStakeType = useCallback(
    (stakeType: StakeType) => {
      switch (stakeType) {
        case StakeType.Contract: return (<svg
          className="icon"
          viewBox="0 0 1024 1024"
          version="1.1"
          xmlns="http://www.w3.org/2000/svg"
          p-id="16540"
          width="22"
          height="22"
        >
          <path
            d="M128 752c0 67.264 53.696 119.52 120.8 153.088C317.76 939.552 410.88 960 512 960v-64c-93.312 0-176.224-18.976-234.592-48.16C217.12 817.664 192 781.952 192 752H128zM512 960c101.12 0 194.208-20.416 263.2-54.912C842.304 871.52 896 819.264 896 752h-64c0 29.952-25.12 65.664-85.408 95.84C688.192 877.024 605.312 896 512 896v64zM192 752V256H128v496h64z m704 0V256h-64v496h64z m-768-224c0 67.264 53.696 119.52 120.8 153.088C317.76 715.552 410.88 736 512 736v-64c-93.312 0-176.224-18.976-234.592-48.16C217.12 593.664 192 557.952 192 528H128zM512 736c101.12 0 194.208-20.416 263.2-54.912C842.304 647.52 896 595.264 896 528h-64c0 29.952-25.12 65.664-85.408 95.84C688.192 653.024 605.312 672 512 672v64zM896 272c0-67.264-53.696-119.52-120.8-153.088C706.24 84.416 613.12 64 512 64v64c93.312 0 176.192 18.976 234.592 48.16C806.88 206.304 832 242.048 832 272h64zM512 64c-101.12 0-194.208 20.416-263.2 54.912C181.696 152.48 128 204.736 128 272h64c0-29.952 25.12-65.696 85.408-95.84C335.776 146.976 418.688 128 512 128V64zM128 272c0 67.264 53.696 119.52 120.8 153.088C317.76 459.552 410.88 480 512 480v-64c-93.312 0-176.224-18.976-234.592-48.16C217.12 337.696 192 301.952 192 272H128zM512 480c101.12 0 194.208-20.416 263.2-54.912C842.304 391.52 896 339.232 896 272h-64c0 29.952-25.12 65.696-85.408 95.84C688.192 397.024 605.312 416 512 416v64z"
            fill="currentColor"
            p-id="16542"
          > </path>
        </svg>);
        case StakeType.Bond: return (<svg
          className="icon"
          viewBox="0 0 1024 1024"
          version="1.1"
          xmlns="http://www.w3.org/2000/svg"
          p-id="54978"
          width="22"
          height="22"
        >
          <path
            d="M512 128C229.34 128 0 256.88 0 416v224c0 141.44 229.34 256 512 256s512-114.56 512-256V416c0-159.12-229.34-288-512-288zM128 733.22C87.38 704 64 671.36 64 640v-84.68A367.3 367.3 0 0 0 128 606z m160 70.64A612.5 612.5 0 0 1 192 770v-129.38a654.78 654.78 0 0 0 96 34z m192 27.36a900 900 0 0 1-128-13.22v-128.54a884.2 884.2 0 0 0 128 13.06z m192-13.22a900 900 0 0 1-128 13.28v-128.76a884.2 884.2 0 0 0 128-13.06z m160-48a612.5 612.5 0 0 1-96 33.8v-129.2a654.78 654.78 0 0 0 96-34z m128-130c0 31.36-23.38 64-64 93.22V606a367.3 367.3 0 0 0 64-50.74z m-448 0c-264 0-448-118-448-224S248 192 512 192s448 118 448 224-184 224-448 224z"
            p-id="54979"
            fill="currentColor"
          ></path>
        </svg>)
        case StakeType.Option: return (
          <svg
            className="icon"
            viewBox="0 0 1024 1024"
            version="1.1"
            xmlns="http://www.w3.org/2000/svg"
            p-id="57816"
            width="22"
            height="22"
          >
            <path
              d="M729.079467 59.776a36.1472 36.1472 0 0 1 36.215466 36.1728v126.626133h163.345067a36.181333 36.181333 0 0 1 34.363733 24.9856L964.266667 500.736v427.3664a36.130133 36.130133 0 0 1-36.1728 36.1728H95.906133A36.130133 36.130133 0 0 1 59.733333 928.093867V500.6848l1.262934-253.166933a36.096 36.096 0 0 1 34.4064-24.9856h163.345066V95.906133A36.138667 36.138667 0 0 1 294.920533 59.733333l434.158934 0.042667z m153.770666 497.809067H580.718933l0.042667 2.952533c0 34.696533-26.5984 63.189333-60.4928 66.269867l-6.075733 0.256a66.56 66.56 0 0 1-66.56-66.56v-2.9184h-306.432v325.265066h741.649066V557.585067z m1.262934-253.5936H139.9296l1.1008 184.1152h306.602667v-2.8672a66.56 66.56 0 0 1 60.526933-66.269867l6.033067-0.290133a66.56 66.56 0 0 1 66.56 66.56v2.8672h302.2592l1.143466-184.1152h-0.042666zM683.861333 141.192533H340.164267v81.339734h343.7056v-81.339734z"
              fill="currentColor"
              p-id="57817"
            ></path>
          </svg>
        )
      }
    }, []);

  const stakeNavGroup = useMemo(() => {
    type E = StakeTypeItemInfo & { stakeType: StakeType };
    let active: E | null = null;
    let all: E[] = [];

    for (let key in stakeTypeRecord) {
      const item = stakeTypeRecord[key as unknown as StakeType];
      all.push({
        ...item,
        stakeType: key as unknown as StakeType,
      });
      if (lastActiveStakeType === key as unknown as StakeType) {
        active = {
          ...item,
          stakeType: key as unknown as StakeType,
        }
      }
    }
    return (
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger>
          <NavStakeItem
            onClick={() => {
              !isStakePage && handleToggleGroupItemClick(active!.path!);
            }}
            path={active!.path}
            label={active!.label}
            todayActive
            icon={getIconByStakeType(active!.stakeType)}
          />
        </PopoverTrigger>
        <PopoverContent className="bg-content border-0">
          <div className="space-y-4">
            {all.map((item) => (
              <div key={item?.label}>
                <OtherNavStakeItem
                  todayActive={item?.todayActive}
                  label={item!.label}
                  path={item?.path}
                  icon={getIconByStakeType(item!.stakeType)}
                  onClick={() => {
                    handleToggleGroupItemClick(item!.path!);
                    setOpen(false);
                  }}
                />
              </div>
            ))}
          </div>
        </PopoverContent>
      </Popover>
    );
  }, [stakeTypeRecord, open, setOpen, handleToggleGroupItemClick, pathname, lastActiveStakeType, isStakePage]);

  useEffect(() => {
    if (pathname === "/stake") {
      setLastActiveStakeType(StakeType.Bond);
    } else if (pathname === "/portfolio") {
      setLastActiveStakeType(StakeType.Option);
    } else if (pathname === "/pools") {
      setLastActiveStakeType(StakeType.Contract);
    }
  }, [pathname]);
  return (
    <div>
      <div className="h-20 w-full"></div>
      <div className="left-0 right-0 fixed bottom-0 grid grid-cols-5 p-[8px_4px] bg-[#1e1e1ed9] backdrop-blur-sm z-40">
        <div
          className={navItemClass({
            state: pathname === "/" ? "active" : "inactive",
          })}
          onClick={() => handleToggleGroupItemClick("/")}
        >
          <svg
            className="icon"
            viewBox="0 0 1024 1024"
            version="1.1"
            xmlns="http://www.w3.org/2000/svg"
            p-id="2295"
            width="22"
            height="22"
          >
            <path
              d="M956.0064 563.2 870.4 563.2l0 307.2c0 22.784-9.9328 51.2-51.2 51.2l-204.8 0 0-307.2L409.6 614.4l0 307.2L204.8 921.6c-41.2672 0-51.2-28.416-51.2-51.2l0-307.2L67.9936 563.2c-30.6176 0-24.064-16.5888-3.072-38.2976L475.7504 113.664C485.7344 103.3216 498.8416 98.2016 512 97.6896c13.1584 0.512 26.2656 5.5808 36.2496 15.9744l410.7776 411.1872C980.0704 546.6112 986.624 563.2 956.0064 563.2z"
              p-id="2296"
              fill="currentColor"
            ></path>
          </svg>
          <span>Home</span>
        </div>

        <div
          className={navItemClass({
            state: pathname === "/launched" ? "active" : "inactive",
          })}
          onClick={() => handleToggleGroupItemClick("/launched")}
        >
          <svg
            className="icon"
            viewBox="0 0 1024 1024"
            version="1.1"
            xmlns="http://www.w3.org/2000/svg"
            p-id="5226"
            width="22"
            height="22"
          >
            <path
              d="M880.093783 177.301764a711.103177 711.103177 0 0 1-83.080556 321.617356c3.366311 5.386098 5.318771 11.782089 5.285108 18.6157a634.503792 634.503792 0 0 1-107.890268 353.967604l-49.484772 73.722212a35.70512 35.70512 0 0 1-62.108439-5.015804L513.603501 789.667403l-80.522159 52.783757a35.70512 35.70512 0 0 1-44.771937-4.645509l-205.008342-205.008342a35.70512 35.70512 0 0 1-4.611846-44.8056l53.490682-81.767695-154.278034-70.79352a35.70512 35.70512 0 0 1-4.98214-62.142102l73.722211-49.484772a634.503792 634.503792 0 0 1 353.933942-107.923932 35.5623 35.5623 0 0 1 22.352305 7.877168A710.674715 710.674715 0 0 1 843.838613 140.979268a35.70512 35.70512 0 0 1 36.288833 36.288833zM806.943844 214.230196l-14.5088 1.312861a640.073791 640.073791 0 0 0-471.721165 286.102774l-66.282664 101.157647 163.939347 163.939347 101.157647-66.282664A640.073791 640.073791 0 0 0 805.59732 228.705333L806.943844 214.230196zM415.374546 293.809789l-7.13658 1.077219a563.093551 563.093551 0 0 0-221.738907 88.09636l-20.871129 14.003854 106.442755 49.013488a710.865143 710.865143 0 0 1 125.395086-137.581132l17.908775-14.609789z m307.748154 317.173825l-8.920724 10.873184c-40.395732 48.205574-87.389434 91.429008-140.274181 128.020809l47.229344 102.638823 14.003854-20.871128a563.093551 563.093551 0 0 0 84.258765-201.069758l3.702942-19.59193zM169.330872 648.517982a35.70512 35.70512 0 0 1 35.682897 35.682897l0 128.25645 128.256451 0a35.70512 35.70512 0 0 1 35.379928 30.869072l0.336632 4.847488a35.70512 35.70512 0 0 1-35.682897 35.682897l-163.973011 0.033663a35.70512 35.70512 0 0 1-35.71656-35.71656L133.647976 684.200879a35.70512 35.70512 0 0 1 35.682896-35.682897z"
              p-id="5227"
              fill="currentColor"
            ></path>
          </svg>
          <span>IDO</span>
        </div>

        <div
          className={navItemClass({
            state: pathname === "/swap" ? "active" : "inactive",
          })}
          onClick={() => handleToggleGroupItemClick("/swap")}
        >
          <svg
            className="icon"
            viewBox="0 0 1024 1024"
            version="1.1"
            xmlns="http://www.w3.org/2000/svg"
            p-id="13655"
            width="21"
            height="21"
          >
            <path
              d="M112.228 296.935s80.841-125.867 208.755-193.405 285.502-48.095 388.856 17.396 138.146 120.75 138.146 120.75l89.028-51.165s18.42-9.21 18.42 12.28v321.318s0 28.652-21.49 18.42c-18.079-8.61-213.597-120.786-275.208-156.178-33.83-15.226-4.108-27.595-4.108-27.595l85.911-49.542s-49.004-61.923-120.725-94.717c-76.773-40.359-148.645-45.144-236.69-11.608-57.408 21.867-125 77.853-173.68 160.56l-97.215-66.514z m798.179 424.658s-80.841 125.866-208.755 193.404-285.502 48.096-388.856-17.396-138.146-120.75-138.146-120.75l-89.028 51.165s-18.42 9.21-18.42-12.28V494.42s0-28.653 21.49-18.42c18.079 8.61 213.597 120.785 275.208 156.177 33.83 15.227 4.108 27.596 4.108 27.596l-85.911 49.54S331.1 771.237 402.82 804.03c76.774 40.36 148.646 45.144 236.691 11.608 57.408-21.867 125-77.853 173.68-160.56l97.215 66.515z"
              fill="currentColor"
              p-id="13656"
            ></path>
          </svg>
          <span>Swap</span>
        </div>
        {stakeNavGroup}

        <div
          className={navItemClass({
            state: pathname === "/my" ? "active" : "inactive",
          })}
          onClick={() => handleToggleGroupItemClick("/my")}
        >
          <svg className="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="2368" width="24" height="24">
            <path d="M332.16 106.666667h359.68C827.904 106.666667 938.666667 219.946667 938.666667 359.210667v305.578666c0 139.264-110.762667 252.544-246.869334 252.544a28.8 28.8 0 0 1-28.416-29.098666c0-16.085333 12.714667-29.098667 28.416-29.098667 104.746667 0 189.994667-87.168 189.994667-194.346667V420.906667h-140.117333c-45.994667 0-83.498667 38.4-83.541334 85.504 0 47.104 37.546667 85.418667 83.541334 85.461333h58.24c15.701333 0 28.416 13.056 28.416 29.098667a28.8 28.8 0 0 1-28.416 29.098666h-58.24c-77.397333 0-140.373333-64.469333-140.416-143.658666 0-79.232 63.018667-143.658667 140.416-143.701334h140.117333v-3.498666c0-107.178667-85.248-194.346667-189.994667-194.346667h-359.68c-84.394667 0-155.221333 56.96-179.925333 134.997333h374.954667c15.701333 0 28.416 13.056 28.416 29.098667a28.757333 28.757333 0 0 1-28.416 29.141333H142.336l-0.042667 0.554667a3.626667 3.626667 0 0 0-0.085333 0.554667v305.578666c0 107.178667 85.205333 194.346667 189.952 194.346667h180.906667c15.744 0 28.458667 13.013333 28.458666 29.098667a28.8 28.8 0 0 1-28.416 29.098666H332.16C196.053333 917.333333 85.333333 804.053333 85.333333 664.789333V359.253333C85.333333 219.946667 196.053333 106.666667 332.16 106.666667z m387.242667 397.098666c0-16.042667 12.757333-29.098667 28.458666-29.098666h12.928c15.701333 0 28.416 13.056 28.416 29.098666a28.8 28.8 0 0 1-28.416 29.098667h-12.928a28.8 28.8 0 0 1-28.458666-29.098667z" fill="currentColor" p-id="2369">
            </path>
          </svg>
          <span>My</span>
        </div>
      </div>
    </div>
  );
};

NavGroup.displayName = "NavGroup";

export default NavGroup;
