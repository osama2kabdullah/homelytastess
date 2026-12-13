// components/layout/storefront-shell.tsx
"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";

const StorefrontChrome = dynamic(
  () => import("./storefront-chrome").then((mod) => mod.StorefrontChrome),
  { ssr: true }
);

export function StorefrontShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  if (pathname.startsWith("/step")) {
    return <>{children}</>;
  }

  return <StorefrontChrome>{children}</StorefrontChrome>;
}