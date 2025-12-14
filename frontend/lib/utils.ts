import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

type FetchDataResponse<T> = {
  res_code: number;
  data: T | null;
  res_msg: string;
};
export async function fetchData<T>(
  url: string,
  data: any = null,
  method: "POST" | "GET" = "POST"
) {
  // TODO: implement request function
  try {
    return (await fetch("https://app.cyclex.cc" + url, {
      method: method,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    }).then((res) => res.json())) as FetchDataResponse<T>;
  } catch (err) {
    console.error(err);
    return {
      res_code: 500,
      data: null,
      res_msg: "Network Error",
    };
  }
}

/** 获取格式化数据 */
export function formatToMillionsOrThousands(value: number) {
  const millionValue = value / 1_000_000;
  if (millionValue >= 0.01) {
    return millionValue.toFixed(2) + "M";
  } else if (value >= 1000) {
    return (value / 1_000).toFixed(2) + "K";
  } else {
    return Number(value).toFixed(2);
  }
}
