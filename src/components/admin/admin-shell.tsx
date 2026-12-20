"use client";

import { useState } from "react";
import Link from "next/link";
import NextTopLoader from "nextjs-toploader";
import { usePathname } from "next/navigation";
import { Noto_Sans_Bengali, Inter } from "next/font/google";
import "@/app/admin.css";
import {
  LayoutGrid,
  Package,
  PlusCircle,
  ShoppingBag,
  Store,
  LogOut,
  Menu,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { logoutAdminAction } from "@/app/admin/actions";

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

const NAV_ITEMS = [
  { href: "/admin/orders", label: "অর্ডারসমূহ", icon: ShoppingBag, exact: false },
  { href: "/admin", label: "All Products", icon: Package, exact: true },
  {
    href: "/admin/products/new",
    label: "নতুন পণ্য যোগ",
    icon: PlusCircle,
    exact: true,
  },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  if (pathname === "/admin/login") {
    return (
      <div
        className={`${hindSiliguri.variable} ${inter.variable} flex min-h-screen flex-col bg-muted/30 font-[family-name:var(--font-bangla)] text-foreground antialiased`}
      >
        <main className="flex-1">{children}</main>
      </div>
    );
  }

  const isActive = (href: string, exact?: boolean) =>
    exact ? pathname === href : pathname?.startsWith(href);

  const SidebarContent = ({ onNavigate }: { onNavigate?: () => void }) => (
    <div className="flex h-full flex-col">
      <nav aria-label="অ্যাডমিন নেভিগেশন" className="flex-1 space-y-1 p-3">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href, item.exact);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                "flex h-11 items-center gap-3 rounded-[8px] px-3 text-sm font-medium transition-colors",
                active
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{item.label}</span>
            </Link>
          );
        })}

        <Separator className="my-3" />

        <Link
          href="/"
          target="_blank"
          onClick={onNavigate}
          className="flex h-10 items-center gap-3 rounded-[8px] px-3 text-md font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
        >
          <Store className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>স্টোরফ্রন্ট দেখুন</span>
        </Link>
      </nav>

      <div className="border-t border-border p-3">
        <form action={logoutAdminAction}>
          <Button
            type="submit"
            variant="outline"
            className="h-10 w-full justify-start gap-2.5 rounded-[8px] text-sm"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            <span>লগআউট</span>
          </Button>
        </form>
      </div>
    </div>
  );

  return (
    <div
      className={`${hindSiliguri.variable} ${inter.variable} flex min-h-screen flex-col bg-muted/20 font-[family-name:var(--font-bangla)] text-foreground antialiased lg:flex-row`}
    >
      <NextTopLoader
        color="#171717"
        height={2.5}
        showSpinner={false}
        shadow="0 0 8px rgba(23, 23, 23, 0.25)"
      />
      <aside className="hidden lg:flex lg:w-64 lg:shrink-0 lg:flex-col lg:border-r lg:border-border lg:bg-background">
        <div className="flex h-16 items-center gap-2.5 border-b border-border px-5">
          <LayoutGrid className="h-5 w-5 text-foreground" aria-hidden="true" />
          <span className="text-base font-bold tracking-tight">
            অ্যাডমিন প্যানেল
          </span>
        </div>
        <SidebarContent />
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-border bg-background/95 px-3 backdrop-blur-xs sm:px-6 lg:h-16">
          <div className="flex items-center gap-2.5">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger
                render={
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    aria-label="মেনু খুলুন"
                    className="h-10 w-10 rounded-[8px] lg:hidden"
                  />
                }
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </SheetTrigger>
              <SheetContent side="left" className="w-64 p-0">
                <SheetHeader className="border-b border-border px-4 py-4 text-left">
                  <SheetTitle className="flex items-center gap-2 text-base font-bold">
                    <LayoutGrid className="h-4 w-4" aria-hidden="true" />
                    <span>অ্যাডমিন প্যানেল</span>
                  </SheetTitle>
                </SheetHeader>
                <SidebarContent onNavigate={() => setOpen(false)} />
              </SheetContent>
            </Sheet>

            <Link
              href="/admin/orders"
              className="text-sm font-bold text-foreground sm:text-base lg:hidden"
            >
              অ্যাডমিন প্যানেল
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <Button
              render={<Link href="/admin/orders" />}
              variant="outline"
              size="sm"
              nativeButton={false}
              className="h-10 gap-1.5 rounded-[8px] px-3 text-md font-medium sm:text-sm"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span>অর্ডার</span>
            </Button>

            <Button
              render={<Link href="/admin/products/new" />}
              size="sm"
              nativeButton={false}
              className="h-10 gap-1.5 rounded-[8px] px-3 text-md font-medium sm:text-sm"
            >
              <PlusCircle className="h-4 w-4" aria-hidden="true" />
              <span>নতুন পণ্য</span>
            </Button>
          </div>
        </header>

        <main className="mx-auto w-full max-w-5xl flex-1 px-3 py-4 sm:px-6 sm:py-6">
          {children}
        </main>

        <footer className="border-t border-border bg-background px-4 py-4 text-center text-md text-muted-foreground sm:px-6">
          অ্যাডমিন ড্যাশবোর্ড · অর্ডার ও পণ্য ব্যবস্থাপনা
        </footer>
      </div>
    </div>
  );
}
