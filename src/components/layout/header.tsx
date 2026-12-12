"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, MessageCircle, ShoppingBag, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTrigger,
} from "@/components/ui/sheet";
import { toBanglaDigits } from "@/lib/format";

const NAV_LINKS = [
  { label: "শীতের গুড়", href: "/#winter-gur" },
  { label: "সকল পণ্য", href: "/#all-products" },
  { label: "কাজের ভিডিও", href: "/#our-process" },
  { label: "ক্রেতাদের রিভিউ", href: "/#reviews" },
];

const WHATSAPP_NUMBER_INTL = "8801XXXXXXXXX"; // Replace with your active WhatsApp number

interface HeaderProps {
  cartCount?: number;
  onOpenCart?: () => void;
}

export function Header({ cartCount = 0, onOpenCart }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER_INTL}?text=${encodeURIComponent(
    "আসসালামু আলাইকুম ঘরোয়া স্বাদ, আমি অর্ডার করতে চাচ্ছি।"
  )}`;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-[1320px] items-center justify-between gap-2 px-3 sm:h-16 sm:px-6">
        {/* Left: Square Illustration Logo + Brand Name */}
        <Link
          href="/"
          onClick={() => setMobileMenuOpen(false)}
          className="flex min-w-0 items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
            <div className="relative h-11 w-11 shrink-0 overflow-hidden sm:h-12 sm:w-12">
            <Image
                src="/logo.png"
                alt="ঘরোয়া স্বাদ লোগো"
                fill
                priority
                sizes="48px"
                className="object-contain"
            />
            </div>

          <div className="min-w-0">
            <span className="block truncate text-[17px] font-bold leading-tight text-foreground sm:text-[19px]">
              ঘরোয়া স্বাদ
            </span>
          </div>
        </Link>

        {/* Center: Desktop Section Links */}
        <nav
          aria-label="প্রধান নেভিগেশন"
          className="hidden items-center gap-6 md:flex lg:gap-8"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted-foreground transition-colors duration-150 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right: Direct Order / WhatsApp / Optional Cart + Mobile Menu Toggle */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          {/* Quick WhatsApp Button */}
          <Button
            nativeButton={false}
            render={
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp-এ মেসেজ দিন"
              />
            }
            variant="outline"
            size="sm"
            className="px-2.5 sm:px-3"
          >
            <MessageCircle
              className="h-4 w-4 shrink-0 text-success"
              aria-hidden="true"
            />
            <span className="hidden sm:inline">WhatsApp</span>
          </Button>

          {/* Primary Action: Jump to Products */}
          <Button
            nativeButton={false}
            render={<Link href="/#winter-gur" />}
            size="sm"
            className="px-3 whitespace-nowrap sm:px-4"
          >
            অর্ডার করুন
          </Button>

          {/* Optional Cart Trigger (shown when onOpenCart is passed) */}
          {onOpenCart && (
            <Button
              type="button"
              variant="outline"
              size="icon-sm"
              onClick={onOpenCart}
              aria-label="আপনার ব্যাগ দেখুন"
              className="relative"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              {cartCount > 0 && (
                <span className="absolute -right-1.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground tabular-nums">
                  {toBanglaDigits(cartCount)}
                </span>
              )}
            </Button>
          )}

          {/* Mobile Navigation Sheet */}
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger
              render={
                <Button
                  type="button"
                  variant="outline"
                  size="icon-sm"
                  aria-label={mobileMenuOpen ? "মেনু বন্ধ করুন" : "মেনু খুলুন"}
                  className="md:hidden"
                />
              }
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </SheetTrigger>

            <SheetContent side="top" className="top-14 h-auto px-0 pb-4 md:hidden">
              <SheetHeader>
              </SheetHeader>
              <nav
                aria-label="মোবাইল নেভিগেশন"
                className="flex flex-col px-4"
              >
                {NAV_LINKS.map((item) => (
                  <Button
                    key={item.href}
                    nativeButton={false}
                    render={
                      <Link
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                      />
                    }
                    variant="ghost"
                    className="justify-start rounded-md"
                  >
                    {item.label}
                  </Button>
                ))}

                <Button
                  nativeButton={false}
                  render={
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setMobileMenuOpen(false)}
                    />
                  }
                  variant="outline"
                  className="mt-2 w-full"
                >
                  <MessageCircle className="h-4 w-4 text-success" aria-hidden="true" />
                  সরাসরি WhatsApp-এ কথা বলুন
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
