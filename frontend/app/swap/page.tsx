import View from "./view";

export default function Page() {
  return (
    <div className="">
      <div className="flex w-full items-center p-6">
        <h1 className="text-3xl font-bold">Swap</h1>
      </div>
      <div className="flex cursor-pointer items-center bg-gradient-to-r from-[#EC502C] to-[#FF8F39] p-[12px_16px] text-white mb-4">
        <div className="flex flex-col gap-s">
          <p className="inline-flex items-center">
            <span className="inline text-lg">Router v2</span>
          </p>
          <p className="text-sm">Flexible routing, Exchange FUST</p>
        </div>
      </div>
      <View />
    </div>
  );
}
