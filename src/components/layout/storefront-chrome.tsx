// components/layout/storefront-chrome.tsx
"use client";

import { Noto_Sans_Bengali, Inter } from "next/font/google";
import "@/app/globals.css";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import NextTopLoader from "nextjs-toploader";
import { CartDrawer } from "@/components/storefront/cart-drawer";
import { CartProvider } from "@/context/cart-context";
import { Analytics } from '@vercel/analytics/next';

const hindSiliguri = Noto_Sans_Bengali({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-bangla",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export function StorefrontChrome({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={`${hindSiliguri.variable} ${inter.variable} min-h-screen bg-background font-[family-name:var(--font-bangla)] text-foreground antialiased`}
    >
      <NextTopLoader
        color="#171717"
        height={2.5}
        showSpinner={false}
        shadow="0 0 8px rgba(23, 23, 23, 0.25)"
      />
      <CartProvider>
        <Header />
        {children}
        <Footer />
        <CartDrawer />
      </CartProvider>
      <Analytics />
    </div>
  );
}