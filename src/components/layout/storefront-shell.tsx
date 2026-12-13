"use client";

import { Suspense } from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";

const StorefrontChrome = dynamic(
  () => import("./storefront-chrome").then((mod) => mod.StorefrontChrome),
  { ssr: true }
);

function StorefrontShellInner({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  if (pathname.startsWith("/step") || pathname.startsWith("/admin")) {
    return <>{children}</>;
  }

  return <StorefrontChrome>{children}</StorefrontChrome>;
}

export function StorefrontShell({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <StorefrontShellInner>{children}</StorefrontShellInner>
    </Suspense>
  );
}
