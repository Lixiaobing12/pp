import MaxCard from "@/components/FlexMaxWidthCard";
import Image from "next/image";
import Link from "next/link";

const LayoutFooter = () => {
  return (
    <div>
      <div className="bg-black text-white">
        <MaxCard>
          <div className="flex flex-col lg:flex-row items-center justify-center">
            <div className="w-full text-left">
              <h2 className="text-xl">Join our community</h2>
              <div className="flex items-center gap-2 my-3">
                <a href="https://s.share11.top/Poseidonfit">
                  <div className="text-[#777575] bg-[#1e1e1e] rounded-full flex items-center gap-1 px-2 py-0.5 leading-none">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 20 20"
                      className="size-5"
                    >
                      <path
                        fill="currentColor"
                        d="M17.881 2.046a.7.7 0 0 0-.715-.123L1.333 8.12a1.11 1.11 0 0 0 .19 2.125l4.102.806v4.574a1.24 1.24 0 0 0 .781 1.159 1.24 1.24 0 0 0 1.368-.292l1.978-2.051 3.139 2.746a1.24 1.24 0 0 0 1.211.251 1.24 1.24 0 0 0 .834-.908l3.171-13.796a.7.7 0 0 0-.226-.688M13.105 4.86l-7 5.012-3.875-.76zm-6.23 10.766v-3.71l1.937 1.7zm6.838.625-6.46-5.664 9.298-6.663z"
                      ></path>
                    </svg>
                    En
                  </div>
                </a>

                <div className="text-[#777575] bg-[#1e1e1e] rounded-full flex items-center gap-1 px-2 py-0.5">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 20 20"
                    className="size-5"
                  >
                    <path
                      fill="currentColor"
                      d="m16.777 16.54-4.89-7.686 4.825-5.309a.625.625 0 0 0-.925-.84L11.192 7.76 8.027 2.79A.63.63 0 0 0 7.5 2.5H3.75a.625.625 0 0 0-.527.96l4.89 7.686-4.825 5.313a.624.624 0 1 0 .925.84l4.596-5.056 3.164 4.971a.63.63 0 0 0 .527.286h3.75a.624.624 0 0 0 .527-.96m-3.934-.29L4.888 3.75h2.266l7.958 12.5z"
                    ></path>
                  </svg>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 w-full text-sm mt-2">
              <div className="flex flex-col items-start gap-2 w-full">
                <div>Info</div>
                <div className="flex flex-col items-start gap-2 text-[#777575]">
                  <div>Help</div>
                  <div>Listing</div>
                  <div>Docs</div>
                  <div>Brand kit</div>
                </div>
              </div>

              <div className="flex flex-col items-start gap-2 self-start">
                <div>Analytics</div>
                <div className="flex flex-col items-start gap-2 text-[#777575]">
                  <div>GeckoTerminal</div>
                  <div>Dex Screenner</div>
                  <div>CoinMarketCap</div>
                  <div>Ave.ai</div>
                </div>
              </div>
            </div>

            <div className="w-full flex items-center justify-between my-4">
              <div className="flex items-center gap-2">
                <Image
                  src="/poseidon/logo.gif"
                  alt="logo"
                  width={25}
                  height={25}
                  className="rounded-full border border-[#ffffff40]"
                  unoptimized
                />
                <span>$0.00</span>
              </div>

              <Link href="/swap">
                <button className="bg-[#2f2f2f] rounded-xl px-4 py-1">
                  Buy FUST
                </button>
              </Link>
            </div>
          </div>
        </MaxCard>
      </div>
    </div>
  );
};
export default LayoutFooter;