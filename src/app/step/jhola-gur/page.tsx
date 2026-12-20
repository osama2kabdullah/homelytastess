import type { Metadata } from "next";
import "./style.css";
import CheckoutForm from "./components/CheckoutForm";
import {
  CheckCircle2,
  Play,
  PhoneCall,
  ArrowDown,
  Leaf,
  Award,
  Truck,
} from "lucide-react";

export const metadata: Metadata = {
  title: "খাঁটি খেজুরের ঝোলা গুড় | ঘরোয়া স্বাদ",
  description:
    "কোনো প্রকার চিনি বা কেমিক্যাল ছাড়া সরাসরি গাছির কাছ থেকে সংগৃহীত ১০০% খাঁটি খেজুরের ঝোলা গুড়। সারা বাংলাদেশে ক্যাশ অন ডেলিভারি।",
  keywords: ["ঝোলা গুড়", "খেজুরের গুড়", "খাঁটি ঝোলা গুড়", "ঘরোয়া স্বাদ", "Jhola Gur"],
  openGraph: {
    title: "খাঁটি খেজুরের ঝোলা গুড় | ঘরোয়া স্বাদ",
    description: "সরাসরি গাছির কাছ থেকে সংগৃহীত প্রাকৃতিক ও সুস্বাদু খেজুরের ঝোলা গুড়।",
    type: "website",
    locale: "bn_BD",
  },
};

export default function JholaGurLandingPage() {
  return (
    <main className="min-h-screen bg-[#faf7f2] text-[#2c1e16] pb-24 lg:pb-20">
      {/* =========================================
          DESKTOP VERSION (Immersive Hero -> Bento -> Centered Checkout)
         ========================================= */}
      <div className="hidden lg:block">
        {/* ১. ফুল-উইডথ সিনেমাটিক হিরো সেকশন */}
        <section className="relative w-full h-[85vh] min-h-[600px] overflow-hidden bg-stone-950 flex items-center">
          <img
            src="/images/jhola-gur-main.jpg"
            alt="খাঁটি খেজুরের ঝোলা গুড়"
            className="absolute inset-0 w-full h-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-transparent" />

          <div className="relative z-10 max-w-7xl mx-auto px-10 w-full grid grid-cols-12 items-center">
            <div className="col-span-7 space-y-6 text-amber-50">
              <p className="text-[20px] font-medium text-amber-300 tracking-wide">
                ঘরোয়া স্বাদ • শীতকালীন সংগ্রহ
              </p>
              <h1 className="text-6xl font-bold leading-[1.15]">
                আসল খেজুরের <br />
                খাঁটি ঝোলা গুড়
              </h1>
              <p className="text-[20px] text-amber-50/90 max-w-xl">
                সরাসরি গাছির রস জাল দিয়ে তৈরি। কোনো চিনি নেই, কোনো হাইড্রোজ নেই।
              </p>

              <div className="flex items-center gap-6 pt-4">
                <a
                  href="#checkout-section"
                  className="bg-amber-600 hover:bg-amber-500 text-white px-8 py-4 rounded-xl text-[20px] font-bold inline-flex items-center gap-2 transition shadow-lg"
                >
                  এখনই অর্ডার করুন • ৳ 520
                  <ArrowDown className="w-5 h-5" />
                </a>
                <a
                  href="#video-gallery"
                  className="border-2 border-amber-200/60 hover:bg-white/10 text-amber-50 px-7 py-4 rounded-xl text-[20px] font-semibold inline-flex items-center gap-2 transition"
                >
                  <Play className="w-5 h-5 fill-amber-200" />
                  ভিডিও দেখুন
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ২. ৩-কলাম ট্রাস্ট স্ট্রিপ */}
        <section className="bg-amber-950 text-amber-50 py-6">
          <div className="max-w-7xl mx-auto px-10 grid grid-cols-3 gap-6 text-center">
            <div className="flex items-center justify-center gap-3 text-[20px] font-medium">
              <Leaf className="w-6 h-6 text-amber-400" />
              ১০০% চিনি ও কেমিক্যাল মুক্ত
            </div>
            <div className="flex items-center justify-center gap-3 text-[20px] font-medium border-x border-amber-800">
              <Award className="w-6 h-6 text-amber-400" />
              সরাসরি গাছির কাছ থেকে সংগ্রহ
            </div>
            <div className="flex items-center justify-center gap-3 text-[20px] font-medium">
              <Truck className="w-6 h-6 text-amber-400" />
              সারা বাংলাদেশে ক্যাশ অন ডেলিভারি
            </div>
          </div>
        </section>

        {/* ৩. Bento Grid গ্যালারি (ভিডিও ও ছবি) */}
        <section id="video-gallery" className="max-w-7xl mx-auto px-10 py-20 space-y-10">
          <div className="text-center space-y-2">
            <h2 className="text-4xl font-bold text-amber-950">গুড়ের ঘনত্ব ও মান দেখুন</h2>
            <p className="text-[20px] text-stone-600">রস জ্বাল দেওয়া থেকে প্যাকেজিং পর্যন্ত</p>
          </div>

          <div className="grid grid-cols-12 gap-6 h-[520px]">
            {/* বাম পাশে বড় ভিডিও */}
            <div className="col-span-7 rounded-3xl overflow-hidden shadow-lg bg-stone-900 relative h-full">
              <video
                controls
                poster="/images/jhola-gur-video-poster.jpg"
                className="w-full h-full object-cover"
              >
                <source src="/videos/jhola-gur-demo.mp4" type="video/mp4" />
              </video>
            </div>

            {/* ডান পাশে ২টি বড় ছবি */}
            <div className="col-span-5 grid grid-rows-2 gap-6 h-full">
              <div className="rounded-3xl overflow-hidden shadow-md bg-stone-200">
                <img
                  src="/images/jhola-gur-texture.jpg"
                  alt="ঝোলা গুড়ের ঘনত্ব"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-3xl overflow-hidden shadow-md bg-stone-200">
                <img
                  src="/images/jhola-gur-packaging.jpg"
                  alt="নিরাপদ প্যাকেজিং"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ৪. সেন্টার্ড চেকআউট সেকশন */}
        <section className="max-w-3xl mx-auto px-6 pt-4 space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-4xl font-bold text-amber-950">সরাসরি অর্ডার করুন</h2>
            <p className="text-[20px] text-stone-600">
              পণ্য হাতে পেয়ে টাকা পরিশোধ করুন
            </p>
          </div>

          <CheckoutForm />

          <div className="flex items-center justify-center gap-3 pt-2 text-[20px] text-stone-700">
            <PhoneCall className="w-6 h-6 text-amber-800" />
            <span>যেকোনো প্রয়োজনে কল করুন: <strong>01700-000000</strong></span>
          </div>
        </section>
      </div>

      {/* =========================================
          MOBILE VERSION (Full-Bleed Reel/Story Style)
         ========================================= */}
      <div className="block lg:hidden">
        {/* ১. ফুল-ব্লিড হিরো কার্ড (রিলস স্টাইল) */}
        <section className="relative w-full h-[80vh] bg-stone-950 overflow-hidden">
          <img
            src="/images/jhola-gur-main.jpg"
            alt="খাঁটি খেজুরের ঝোলা গুড়"
            className="absolute inset-0 w-full h-full object-cover opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/30" />

          {/* টপ লোগো */}
          <div className="absolute top-4 left-4 right-4 flex justify-between items-center z-10">
            <span className="bg-black/45 backdrop-blur-md text-amber-50 px-4 py-1.5 rounded-full text-[18px] font-medium">
              ঘরোয়া স্বাদ
            </span>
            <span className="bg-amber-600 text-white px-4 py-1.5 rounded-full text-[18px] font-bold">
              ৳ 520 / 1kg
            </span>
          </div>

          {/* বটম টেক্সট ও বাটন */}
          <div className="absolute bottom-8 left-4 right-4 z-10 space-y-4 text-amber-50">
            <h1 className="text-[36px] font-bold leading-tight">
              খাঁটি খেজুরের <br /> ঝোলা গুড়
            </h1>
            <p className="text-[18px] text-amber-50/90">
              ১০০% চিনি ও কেমিক্যাল মুক্ত • ক্যাশ অন ডেলিভারি
            </p>
            <a
              href="#checkout-section"
              className="w-full bg-amber-600 text-white py-4 rounded-xl text-[20px] font-bold flex items-center justify-center gap-2 shadow-xl"
            >
              এখনই অর্ডার করুন
              <ArrowDown className="w-5 h-5" />
            </a>
          </div>
        </section>

        {/* ২. ভার্টিক্যাল ভিডিও (মোবাইলে ৯:১৬ বা ৪:৫ এর কাছাকাছি) */}
        <section className="px-4 py-8 space-y-4">
          <h2 className="text-[24px] font-bold text-amber-950">ভিডিওতে দেখুন</h2>
          <div className="rounded-2xl overflow-hidden shadow-lg bg-stone-900 aspect-[4/5]">
            <video
              controls
              poster="/images/jhola-gur-video-poster.jpg"
              className="w-full h-full object-cover"
            >
              <source src="/videos/jhola-gur-demo.mp4" type="video/mp4" />
            </video>
          </div>
        </section>

        {/* ৩. হরিজন্টাল স্ক্রলিং ফটো গ্যালারি */}
        <section className="pl-4 pb-8 space-y-3">
          <h2 className="text-[22px] font-bold text-amber-950">আরও ছবি</h2>
          <div className="flex gap-3 overflow-x-auto pr-4 pb-2 snap-x">
            <div className="w-[75vw] shrink-0 snap-center rounded-2xl overflow-hidden aspect-square bg-stone-200 shadow-sm">
              <img
                src="/images/jhola-gur-texture.jpg"
                alt="ঝোলা গুড়ের ঘনত্ব"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="w-[75vw] shrink-0 snap-center rounded-2xl overflow-hidden aspect-square bg-stone-200 shadow-sm">
              <img
                src="/images/jhola-gur-packaging.jpg"
                alt="নিরাপদ প্যাকেজিং"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* ৪. ছোট বুলেট পয়েন্টস */}
        <section className="px-4 pb-8 space-y-3">
          <div className="flex items-center gap-3 bg-white p-4 rounded-xl border border-amber-900/10">
            <CheckCircle2 className="w-6 h-6 text-amber-800 shrink-0" />
            <span className="text-[18px] font-medium">১০০% চিনি ও হাইড্রোজ মুক্ত</span>
          </div>
          <div className="flex items-center gap-3 bg-white p-4 rounded-xl border border-amber-900/10">
            <CheckCircle2 className="w-6 h-6 text-amber-800 shrink-0" />
            <span className="text-[18px] font-medium">পণ্য হাতে পেয়ে টাকা পরিশোধ</span>
          </div>
        </section>

        {/* ৫. চেকআউট ফর্ম */}
        <section className="px-4 pb-8">
          <CheckoutForm />
        </section>

        {/* ৬. হেল্পলাইন */}
        <div className="px-4 pb-4 text-center space-y-1">
          <p className="text-[18px] text-stone-600">অর্ডার করতে কল করুন</p>
          <a
            href="tel:01700000000"
            className="text-[22px] font-bold text-amber-900 inline-flex items-center gap-2"
          >
            <PhoneCall className="w-5 h-5" />
            01700-000000
          </a>
        </div>

        {/* মোবাইল ফ্লোটিং অর্ডার বাটন */}
        <div className="fixed bottom-4 left-4 right-4 z-50">
          <a
            href="#checkout-section"
            className="w-full bg-amber-950 text-amber-50 py-3.5 px-5 rounded-2xl shadow-2xl flex items-center justify-between text-[18px] font-bold"
          >
            <span>ঝোলা গুড় • ৳ 520</span>
            <span className="bg-amber-600 px-4 py-1.5 rounded-xl">অর্ডার করুন</span>
          </a>
        </div>
      </div>
    </main>
  );
}
