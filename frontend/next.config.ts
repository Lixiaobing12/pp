import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  async rewrites() {
    return [
      {
        source: "/web/:path*", // 匹配所有以 /api 开头的请求
        destination: "https://poseidon.fit/web/:path*",
      },
    ];
  },
  reactStrictMode: true,

  webpack(config) {
    config.externals.push("pino-pretty", "lokijs", "encoding");
    return config
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },
};

export default nextConfig;
