import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  Clock,
  MapPin,
  MessageCircle,
  ThumbsUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const QUICK_LINKS = [
  { label: "শীতের খাঁটি গুড়", href: "/#winter-gur" },
  { label: "সকল পণ্য", href: "/#all-products" },
  { label: "কাজের রিল ভিডিও", href: "/#our-process" },
  { label: "ক্রেতাদের রিভিউ", href: "/#reviews" },
];

const WHATSAPP_NUMBER_INTL = "8801XXXXXXXXX"; // Replace with your active WhatsApp number (country code + number)
const WHATSAPP_DISPLAY = "+৮৮০ ১XXX-XXXXXX";
const FACEBOOK_PAGE_URL = "https://www.facebook.com/"; // Replace with your ঘরোয়া স্বাদ Facebook page URL

export function Footer() {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER_INTL}?text=${encodeURIComponent(
    "আসসালামু আলাইকুম ঘরোয়া স্বাদ, পণ্য সম্পর্কে জানতে চাচ্ছি।"
  )}`;

  return (
    <footer className="border-t border-border bg-muted/40 text-foreground">
      <div className="mx-auto max-w-[1320px] px-3 py-10 sm:px-6 md:py-14">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* 1. Brand Identity & Logo */}
          <div className="space-y-3 lg:col-span-5">
            <div className="flex flex-col gap-2.5">
              <div className="relative h-24 w-24 shrink-0 sm:h-28 sm:w-28">
                <Image
                  src="/logo.png"
                  alt="ঘরোয়া স্বাদ লোগো"
                  fill
                  sizes="112px"
                  className="object-contain"
                />
              </div>
              <div>
                <p className="text-lg font-bold leading-tight text-foreground">
                  ঘরোয়া স্বাদ
                </p>
                <p className="mt-1 max-w-sm text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  রাজশাহী থেকে সরাসরি নিজের তদারকিতে তৈরি খাঁটি গুড় ও ঘরোয়া
                  খাবার।
                </p>
              </div>
            </div>
          </div>

          {/* 2. Quick Links */}
          <div className="space-y-3 lg:col-span-3">
            <h2 className="text-sm font-semibold text-foreground">লিংক</h2>
            <ul className="space-y-1.5 text-sm">
              {QUICK_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-8 items-center text-muted-foreground transition-colors duration-150 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Direct Contact & Store Info */}
          <div className="space-y-3 sm:col-span-2 lg:col-span-4">
            <h2 className="text-sm font-semibold text-foreground">
              সরাসরি যোগাযোগ
            </h2>

            <div className="space-y-1.5 text-xs text-muted-foreground sm:text-sm">
              <p className="flex items-center gap-2">
                <MapPin
                  className="h-4 w-4 shrink-0 text-foreground"
                  aria-hidden="true"
                />
                <span>রাজশাহী, বাংলাদেশ</span>
              </p>
              <p className="flex items-center gap-2">
                <Clock
                  className="h-4 w-4 shrink-0 text-foreground"
                  aria-hidden="true"
                />
                <span>সকাল ৯টা – রাত ১০টা</span>
              </p>
            </div>

            <div className="flex flex-col gap-2.5 pt-1">
              <Button
                render={
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
                variant="outline"
                className="h-10 w-full justify-between"
                nativeButton={false}
              >
                <span className="inline-flex items-center gap-2">
                  <MessageCircle
                    className="h-4 w-4 shrink-0 text-success"
                    aria-hidden="true"
                  />
                  <span className="tabular-nums">
                    WhatsApp ({WHATSAPP_DISPLAY})
                  </span>
                </span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-muted-foreground"
                  aria-hidden="true"
                />
              </Button>

              <Button
                nativeButton={false}
                render={
                  <a
                    href={FACEBOOK_PAGE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
                variant="outline"
                className="h-10 w-full justify-between"
              >
                <span className="inline-flex items-center gap-2">
                  <ThumbsUp
                    className="h-4 w-4 shrink-0 text-info"
                    aria-hidden="true"
                  />
                  <span>Facebook Page — ঘরোয়া স্বাদ</span>
                </span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-muted-foreground"
                  aria-hidden="true"
                />
              </Button>
            </div>
          </div>
        </div>

        <Separator className="mt-8 sm:mt-10" />

        <div className="flex flex-col items-start justify-between gap-3 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p className="tabular-nums">© ২০২৬ ঘরোয়া স্বাদ। সর্বস্বত্ব সংরক্ষিত।</p>

          <p>
            Developed by{" "}
            <span className="font-medium text-foreground">Osama Abdullah</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
