import type { Metadata } from "next";
import { StorefrontShell } from "@/components/layout/storefront-shell";

export const metadata: Metadata = {
  title: "খাঁটি ও অর্গানিক খাবার | সরাসরি গ্রাম থেকে আপনার ঘরে",
  description:
    "শতভাগ ভেজালমুক্ত খেজুরের গুড়, ফয়েল গুড়, চকলেট গুড় এবং হাতে তৈরি কুমড়োবড়ি। সারা বাংলাদেশে ক্যাশ অন ডেলিভারি।",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="bn">
      <body style={{ margin: 0, padding: 0 }}>
        <StorefrontShell>{children}</StorefrontShell>
      </body>
    </html>
  );
}