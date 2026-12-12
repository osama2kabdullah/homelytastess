import type { Metadata } from "next";
import { Hind_Siliguri, Inter } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";

const hindSiliguri = Hind_Siliguri({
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

export const metadata: Metadata = {
  title: "খাঁটি ও অর্গানিক খাবার | সরাসরি গ্রাম থেকে আপনার ঘরে",
  description:
    "শতভাগ ভেজালমুক্ত খেজুরের গুড়, ফয়েল গুড়, চকলেট গুড় এবং হাতে তৈরি কুমড়োবড়ি। সারা বাংলাদেশে ক্যাশ অন ডেলিভারি।",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="bn" className={`${hindSiliguri.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-background font-[family-name:var(--font-bangla)] text-foreground antialiased">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
