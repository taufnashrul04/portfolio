import type { Metadata, Viewport } from "next";
import { DM_Sans, JetBrains_Mono, Sora } from "next/font/google";
import "./globals.css";
import Cursor from "@/components/Cursor";

const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans" });
const jetBrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono" });
const sora = Sora({ subsets: ["latin"], variable: "--font-sora" });

export const viewport: Viewport = {
  themeColor: "#04111f",
};

export const metadata: Metadata = {
  title: "skypots · Web3 Builder navigating the onchain deep",
  description: "Diving into decentralized infrastructure since 2021. Shipping products, growing communities, and surfacing alpha across the Web3 ocean.",
  openGraph: {
    title: "skypots · Web3 Builder",
    description: "Diving into decentralized infrastructure since 2021. Shipping products, growing communities, and surfacing alpha across the Web3 ocean.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${dmSans.variable} ${jetBrainsMono.variable} ${sora.variable} antialiased`}>
        <Cursor />
        {children}
      </body>
    </html>
  );
}
