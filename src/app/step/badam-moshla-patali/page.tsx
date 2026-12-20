import {
  CheckCircle2,
  ShieldCheck,
  Truck,
  Play,
} from "lucide-react";
import Image from "next/image";
import "./style.css";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import CheckoutForm, { type LandingProductConfig } from "./components/CheckoutForm";
import type { Metadata } from "next";
import { Hind_Siliguri } from "next/font/google";

const hindSiliguri = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hind-siliguri",
  display: "swap",
});

export const metadata: Metadata = {
  title: "স্পেশাল বাদাম পাটালি — ঘরোয়া স্বাদ",
  description: "খেজুরের গুড়, চিনাবাদাম, এলাচ ও দারুচিনির স্পেশাল পাটালি।",
};

export default function SpecialBadamPataliPage() {
  // Replace with your actual WhatsApp number & formatted phone
  const WHATSAPP_NUMBER = "8801XXXXXXXXX";
  const DISPLAY_PHONE = "01XXX-XXXXXX";

  const productConfig: LandingProductConfig = {
    productId: "special-badam-patali-1kg",
    slug: "special-badam-patali",
    name: "স্পেশাল বাদাম পাটালি",
    price: 650,
    unit: "কেজি",
    image: "/images/badam-patali.jpeg",
  };

  return (
    <div
      className={`${hindSiliguri.variable} font-[family-name:var(--font-hind-siliguri)] min-h-screen bg-[#FDFBF7] text-stone-900 pb-20 lg:pb-16 selection:bg-amber-200`}
    >
      {/* Top Trust Bar */}
      <div className="bg-amber-900 text-amber-50 text-center py-1.5 sm:py-2.5 px-3 sm:px-4 text-xs sm:text-sm font-medium tracking-normal sm:tracking-wide">
        কোন অগ্রিম টাকা ছাড়া — পণ্য হাতে পেয়ে দেখে মূল্য পরিশোধ করুন (Cash on Delivery)
      </div>

      {/* Responsive Container */}
      <main className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 pt-4 sm:pt-6 lg:pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-12 items-start">
          {/* LEFT COLUMN (Static Server Rendered Content) */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-8">
            {/* Hero Section */}
            <section className="text-center lg:text-left">
              {/* logo */}

              <h1 className="text-xl sm:text-4xl lg:text-[42px] font-bold text-stone-900 leading-snug sm:leading-tight mb-2 sm:mb-3">
                স্পেশাল <span className="text-amber-700">বাদাম ও মসলার</span> খেজুরের পাটালি
              </h1>

              <p className="text-xs sm:text-base text-stone-600 mb-3.5 sm:mb-5 max-w-xl mx-auto lg:mx-0">
                খাঁটি খেজুরের গুড়ের সাথে ভাজা চিনাবাদাম, এলাচ ও দারুচিনির রাজকীয় স্বাদ।
              </p>

              {/* Hero Product Photo Placeholder */}
              <div className="relative aspect-[4/3] w-full rounded-md overflow-hidden bg-amber-50 border-2 border-dashed border-amber-300 flex flex-col items-center justify-center mb-3.5 sm:mb-5 shadow-sm">
                <Image
                  src="/images/badam-patali.jpeg"
                  alt="স্পেশাল বাদাম পাটালি"
                  loading="eager"
                  className="w-full h-full object-cover"
                  width={500}
                  height={375}
                />
                <Badge className="absolute top-2.5 right-2.5 sm:top-3.5 sm:right-3.5 bg-red-600 hover:bg-red-600 text-white text-xs sm:text-sm font-bold px-2.5 sm:px-3.5 py-0.5 sm:py-1 rounded-sm shadow">
                  ১ কেজি — ৬৫০৳
                </Badge>
              </div>

              {/* Mobile-only Hero CTA (Pure Anchor Link - Zero JS) */}
              <Button
                size="lg"
                className="w-full lg:hidden bg-amber-700 hover:bg-amber-800 text-white font-bold text-sm sm:text-base h-10 sm:h-12 rounded-sm shadow-md"
              >
                <a href="#checkout-section">
                  এখনই অর্ডার করুন — ৬৫০ টাকা
                </a>
              </Button>
            </section>

            {/* Video Proof Section */}
            <section className="bg-white rounded-md p-3.5 sm:p-6 border border-stone-200/80 shadow-sm">
              <div className="text-center mb-3 sm:mb-5">
                <h2 className="text-base sm:text-xl font-bold text-stone-900">
                  দেখুন কীভাবে তৈরি হয় ও ভেতরে কী আছে
                </h2>
              </div>

              {/* 9:16 Vertical Video Placeholder */}
              <div className="relative aspect-[9/16] max-w-[230px] sm:max-w-[300px] mx-auto rounded-md overflow-hidden bg-stone-900 border border-stone-300 shadow-lg group">
                <Image
                  src="/videos/gallery-reels/thumbnails/reel-11.jpg"
                  alt="স্পেশাল বাদাম পাটালি তৈরির ভিডিও থাম্বনেইল"
                  fill
                  sizes="(max-width: 640px) 230px, 300px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-black/35 flex flex-col items-center justify-center text-white p-3 sm:p-4">
                  <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-sm bg-amber-600/95 flex items-center justify-center mb-2 sm:mb-3 shadow-lg">
                    <Play className="w-5 h-5 sm:w-6 sm:h-6 text-white fill-white ml-0.5" />
                  </div>
                  <p className="text-xs sm:text-sm font-semibold bg-black/60 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-sm">
                    ভিডিও শীঘ্রই আসছে
                  </p>
                </div>
              </div>
            </section>

            {/* 4 Key Ingredients */}
            <section>
              <h2 className="text-base sm:text-xl font-bold text-center lg:text-left text-stone-900 mb-2.5 sm:mb-4">
                যা যা থাকছে প্রতি কেজি পাটালিতে
              </h2>

              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2.5 sm:gap-4">
                {[
                  { title: "খাঁটি খেজুরের গুড়", sub: "", photo: "/images/khejur-rosh.png" },
                  { title: "চিনাবাদাম", sub: "", photo: "/images/china-badam.png" },
                  { title: "এলাচ", sub: "", photo: "/images/elach.png" },
                  { title: "দারুচিনি", sub: "", photo: "/images/daruchini.png" },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 sm:p-4 rounded-md bg-white border border-amber-200/70 flex flex-col items-center text-center shadow-2xs"
                  >
                    <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-sm bg-amber-50 border border-dashed border-amber-300 flex items-center justify-center text-[11px] text-amber-800 font-medium mb-1.5 sm:mb-2.5">
                      {item.photo ? (
                        <img src={item.photo} alt={item.title} className="w-full h-full object-cover" />
                      ) : (
                        `[ছবি ${idx + 1}]`
                      )}
                    </div>
                    <h3 className="text-xs sm:text-sm font-bold text-stone-900">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-stone-600 mt-0.5">{item.sub}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Photo Gallery */}
            <section>
              <h2 className="text-base sm:text-xl font-bold text-center lg:text-left text-stone-900 mb-2.5 sm:mb-4">
                পিঠা, রুটি বা সরাসরি — যেভাবে খুশি খেতে পারেন
              </h2>
              <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
                <div className="aspect-square rounded-md bg-white border border-dashed border-stone-300 flex items-center justify-center p-2 sm:p-4 text-center">
                  <Image src="/images/khejur-badam-1.jpeg" alt="পাটালি খাওয়ার ছবি ১" className="w-full h-full object-cover" width={300} height={300} />
                </div>
                <div className="aspect-square rounded-md bg-white border border-dashed border-stone-300 flex items-center justify-center p-2 sm:p-4 text-center">
                  <Image src="/images/khejur-badam-2.jpeg" alt="পাটালি খাওয়ার ছবি ২" className="w-full h-full object-cover" width={300} height={300} />
                </div>
              </div>
            </section>

            {/* Trust Guarantees */}
            <section className="bg-emerald-50/80 border border-emerald-200 rounded-md p-3.5 sm:p-5 space-y-2 sm:space-y-3">
              <div className="flex items-start gap-2 sm:gap-3">
                <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600 shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-stone-800">
                  <strong>১০০% কেমিক্যাল ও হাইড্রোজ মুক্ত:</strong>
                </p>
              </div>
              <div className="flex items-start gap-2 sm:gap-3">
                <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600 shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-stone-800">
                  <strong>ডেলিভারি ম্যানের সামনে প্যাকেট খুলে যাচাই করে নেবেন।</strong>
                </p>
              </div>
              <div className="flex items-start gap-2 sm:gap-3">
                <Truck className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600 shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-stone-800">
                  <strong>৩-৫ দিনে সারা বাংলাদেশে হোম ডেলিভারি</strong>
                </p>
              </div>
            </section>
          </div>

          {/* RIGHT COLUMN (Interactive Client Island) */}
          <div id="checkout-section" className="lg:col-span-5 lg:sticky lg:top-6 scroll-mt-4 sm:scroll-mt-6">
            <CheckoutForm
              product={productConfig}
              whatsappNumber={WHATSAPP_NUMBER}
              displayPhone={DISPLAY_PHONE}
              unitPrice={650}
            />
          </div>
        </div>
      </main>

      {/* Sticky Bottom Bar (Mobile & Tablet Only - Pure Anchor Link) */}
      <div className="fixed bottom-0 inset-x-0 bg-white/95 backdrop-blur border-t border-stone-200 px-3 py-2 sm:p-3 z-50 lg:hidden">
        <div className="max-w-md mx-auto flex items-center justify-between gap-2 sm:gap-3">
          <div>
            <p className="text-[11px] text-stone-500">১ কেজি বাদাম পাটালি</p>
            <p className="text-sm sm:text-base font-bold text-amber-800">৬৫০ টাকা (COD)</p>
          </div>
          <Button
            className="bg-amber-700 hover:bg-amber-800 text-white font-bold text-xs sm:text-sm px-4 sm:px-5 h-9 sm:h-10 rounded-sm shadow"
          >
            <a href="#checkout-section">অর্ডার করুন</a>
          </Button>
        </div>
      </div>
    </div>
  );
}