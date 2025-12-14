import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Providers from "../common/Providers";
import LayoutHeader from "@/common/LayoutHeader";
import LayoutFooter from "@/common/LayoutFooter";
import { Toaster } from "@/components/ui/toaster";
import NavGroup from "@/common/NavGroup";
import Bind from "@/components/Bind";
import Signin from "@/components/SIgnin";

const suisseintl = localFont({
  src: [
    {
      path: "./fonts/SuisseIntl-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/SuisseIntl-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/SuisseIntl-SemiBold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "./fonts/SuisseIntl-Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-suisseintl",
});

export const metadata: Metadata = {
  title: "Poseidon — DEX on BSC",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <meta
        name="viewport"
        content="width=device-width, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0, user-scalable=no"
      />
      <body className={`${suisseintl.variable} antialiased`}>
        <Providers>
          <div>
            <LayoutHeader />
            {children}
            <LayoutFooter />
            <NavGroup />
            <Bind />
            <Signin />
          </div>
        </Providers>
        <Toaster />
      </body>
    </html>
  );
}
