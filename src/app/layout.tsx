import type { Metadata, Viewport } from "next";
import "./globals.css";
import Cursor from "@/components/Cursor";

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
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,400;0,500;0,600;0,700&family=JetBrains+Mono:wght@400;500;700&family=Sora:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased">
        <Cursor />
        {children}
      </body>
    </html>
  );
}
