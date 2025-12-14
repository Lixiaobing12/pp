import Image from "next/image";
import Link from "next/link";

export default async function Home() {
  return (
    <div className="p-4 grid w-full grid-cols-2 gap-3 md:grid-cols-3 md:gap-x-6 md:gap-y-6">
      <div className="flex w-full cursor-pointer h-[240px] col-span-2 md:col-span-3">
        <Link
          href="/launched"
          className="relative flex w-full flex-col overflow-hidden rounded-3xl bg-content duration-100 ease-in-out hover:bg-deep-hover hover:transition-all active:scale-[0.97] p-5"
        >
          <h2 className="text-xl title-semiBold-XS mb-[2px] md:title-semiBold-S md:mb-[4px]">
            IDO
          </h2>
          <h3 className="text-sm text-secondaray">
            Join IDO on Poseidon, Earn $POS
          </h3>
          <div
            data-v-1da21569=""
            className="bg-image h-[150px] md:h-[240px]"
            style={{ backgroundImage: "url('/poseidon/ido.png')" }}
          ></div>
        </Link>
      </div>

      <div className="flex w-full cursor-pointer h-[240px] col-span-2 md:col-span-3">
        <div className="relative flex w-full flex-col overflow-hidden rounded-3xl bg-content duration-100 ease-in-out hover:bg-deep-hover hover:transition-all active:scale-[0.97] p-5">
          <h2 className="text-xl title-semiBold-XS mb-[2px] md:title-semiBold-S md:mb-[4px]">
            Swap
          </h2>
          <h3 className="text-sm text-secondaray">
            Buy, sell, and explore tokens on POSEIDON
          </h3>
          <div
            data-v-1da21569=""
            className="bg-image h-[150px] md:h-[240px]"
            style={{ backgroundImage: "url('/poseidon/swap.webp')" }}
          ></div>
        </div>
      </div>

      <div
        data-v-1da21569=""
        className="flex w-full cursor-pointer h-[108px] md:h-[140px]"
      >
        <div className="relative flex w-full flex-col overflow-hidden rounded-3xl bg-content duration-100 ease-in-out hover:bg-deep-hover hover:transition-all active:scale-[0.97] p-3">
          <h2 className=" body-semiBold-XS md:body-semiBold-S">Pools</h2>
          <div
            data-v-1da21569=""
            className="bg-image h-[86px] md:h-[140px]"
            style={{ backgroundImage: "url('/poseidon/pool.webp')" }}
          ></div>
        </div>
      </div>

      <div className="relative flex w-full flex-col overflow-hidden rounded-3xl bg-content duration-100 ease-in-out hover:bg-deep-hover hover:transition-all active:scale-[0.97] p-3">
        <h2 className="">Stake</h2>
        <div
          className="bg-image h-[102px] md:h-[140px] md:w-full"
          style={{ backgroundImage: "url('/poseidon/stake.webp')" }}
        ></div>
      </div>

      <div className="flex w-full cursor-pointer h-[108px] md:h-[140px] col-span-2 md:col-span-1">
        <div className="relative flex w-full flex-col overflow-hidden rounded-3xl bg-content duration-100 ease-in-out hover:bg-deep-hover hover:transition-all active:scale-[0.97] p-3">
          <h2 className="">Portfolio</h2>
          <div
            className="bg-image h-[102px] md:h-[140px]"
            style={{ backgroundImage: "url('/poseidon/portfolio.webp')" }}
          ></div>
        </div>
      </div>

      <div className="bg-content rounded-3xl relative col-span-2 h-[474px] overflow-hidden border-none p-5 sm:h-[270px] sm:p-6 md:col-span-3 lg:h-[250px]">
        <div
          className="absolute bottom-[-273px] right-[-131px] size-[529px] bg-cover bg-[0] sm:bottom-[-238px] sm:right-[-183px] sm:size-[532px] md:right-[-122px] lg:bottom-[-282px] lg:right-[-123px] lg:size-[593px]"
          style={{
            backgroundImage: "url('/poseidon/coins.webp')",
            backgroundRepeat: "no-repeat",
          }}
        ></div>
        <div className="flex items-center gap-2">
          <Image
            src="/poseidon/logo.gif"
            alt="logo"
            width={40}
            height={40}
            className="pointer-events-none size-6 rounded-full border border-solid border-[#2F2F2F] sm:size-7"
          />
          <span className="text-xl font-semibold sm:text-2xl sm:leading-7">
            $FUST
          </span>
        </div>
        <div className="relative pt-1 text-sm font-medium text-secondaray sm:pt-1.5">
          Buy, hold and stake the native token of Poseidon
        </div>
        <div className="relative py-4">
          <div className="flex flex-col gap-1.5 pb-3 pt-1 lg:flex-row lg:gap-6 lg:pb-4 lg:pt-2">
            <div className="flex justify-between border-solid border-main text-sm sm:w-[264px] lg:w-[120px] lg:flex-col lg:border-r">
              <span className="text-sm font-medium text-secondaray lg:text-xs">
                Market cap
              </span>
              <span className="font-semibold lg:text-xl lg:font-medium">
                --
              </span>
            </div>
            <div className="flex justify-between border-solid border-main text-sm sm:w-[264px] lg:w-[120px] lg:flex-col lg:border-r">
              <span className="text-sm font-medium text-secondaray lg:text-xs">
                Total supply
              </span>
              <span className="font-semibold lg:text-xl lg:font-medium">
                --
              </span>
            </div>
            <div className="flex justify-between text-sm sm:w-[264px] lg:w-[120px] lg:flex-col">
              <span className="text-sm font-medium text-secondaray lg:text-xs">
                Circulating supply
              </span>
              <span className="flex items-center gap-1 font-semibold lg:text-xl lg:font-medium">
                --
                <span className="rounded-md text-[#4ba0ff] bg-[#212f40] px-1 py-[2px] text-xs font-semibold text-info">
                  0%
                </span>
              </span>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 pb-[52px]">
          <div>
            <button
              type="button"
              className="bg-[#ec502c] rounded-xl py-3 w-full relative flex justify-center items-center active:scale-95 transition-all duration-300 ease-in-out"
            >
              <span>Buy FUST</span>
            </button>
          </div>

          <div>
            <button
              type="button"
              className="bg-[#2f2f2f] rounded-xl py-3 w-full relative flex justify-center items-center active:scale-95 transition-all duration-300 ease-in-out"
            >
              <span>Learn more</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
