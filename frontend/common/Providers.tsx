"use client";

import { Provider } from "jotai";
import { SWRConfig } from "swr";
import { WagmiProvider, http } from "wagmi";
import { config } from "@/config/wagmi.config";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { darkTheme, RainbowKitProvider } from "@rainbow-me/rainbowkit";
import "@rainbow-me/rainbowkit/styles.css";

const queryClient = new QueryClient();

function SWRConfigProvider({ children }: React.PropsWithChildren<{}>) {
  const customFetcher = async (url: string | any[]) => {
    let uri = typeof url === "string" ? url : url[0];
    let data = {};
    if (typeof url === "object" && url.length > 1) {
      data = Object.assign(data, url[1]);
    }
    return await fetch(uri, {
      method: "POST",
      body: JSON.stringify(data),
    });
  };
  return (
    <SWRConfig
      value={{
        fetcher: customFetcher,
      }}
    >
      {children}
    </SWRConfig>
  );
}

function Providers({ children }: React.PropsWithChildren<{}>) {
  return (
    <Provider>
      <WagmiProvider config={config}>
        <QueryClientProvider client={queryClient}>
          <RainbowKitProvider
            locale="en-US"
            modalSize="compact"
            theme={darkTheme()}
          >
            <SWRConfigProvider>{children}</SWRConfigProvider>
          </RainbowKitProvider>
        </QueryClientProvider>
      </WagmiProvider>
    </Provider>
  );
}

export default Providers;
