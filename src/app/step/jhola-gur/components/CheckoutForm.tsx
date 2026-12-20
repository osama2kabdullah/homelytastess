"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Truck, ShieldCheck, ShoppingBag } from "lucide-react";

export default function CheckoutForm() {
  return (
    <Card
      id="checkout-section"
      className="border-2 border-amber-900/15 bg-white shadow-lg rounded-2xl overflow-hidden"
    >
      <CardHeader className="bg-amber-950 text-amber-50 p-5 md:p-6">
        <CardTitle className="text-[22px] md:text-[24px] font-bold flex items-center gap-2">
          <ShoppingBag className="w-6 h-6 text-amber-400" />
          অর্ডার করতে নিচের তথ্য দিন
        </CardTitle>
      </CardHeader>

      <CardContent className="p-5 md:p-6 space-y-6">
        {/* প্যাকেজ সিলেকশন */}
        <div className="space-y-3">
          <Label className="text-[18px] font-semibold text-stone-800">
            পরিমাণ নির্বাচন করুন
          </Label>
          <RadioGroup defaultValue="1kg" className="grid grid-cols-1 gap-3">
            <label className="flex items-center justify-between border-2 border-amber-900/20 rounded-xl p-4 cursor-pointer hover:border-amber-700 bg-amber-50/50 transition">
              <div className="flex items-center gap-3">
                <RadioGroupItem value="500g" id="pack-500g" />
                <span className="text-[18px] font-medium">500g ঝোলা গুড়</span>
              </div>
              <span className="text-[20px] font-bold text-amber-900">৳ 280</span>
            </label>

            <label className="flex items-center justify-between border-2 border-amber-700 rounded-xl p-4 cursor-pointer bg-amber-50 transition">
              <div className="flex items-center gap-3">
                <RadioGroupItem value="1kg" id="pack-1kg" />
                <span className="text-[18px] font-semibold">1kg ঝোলা গুড়</span>
              </div>
              <span className="text-[20px] font-bold text-amber-900">৳ 520</span>
            </label>

            <label className="flex items-center justify-between border-2 border-amber-900/20 rounded-xl p-4 cursor-pointer hover:border-amber-700 bg-amber-50/50 transition">
              <div className="flex items-center gap-3">
                <RadioGroupItem value="2kg" id="pack-2kg" />
                <span className="text-[18px] font-medium">2kg ফ্যামিলি প্যাক</span>
              </div>
              <span className="text-[20px] font-bold text-amber-900">৳ 990</span>
            </label>
          </RadioGroup>
        </div>

        {/* কাস্টমার তথ্য */}
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-[18px] font-medium">
              আপনার নাম *
            </Label>
            <Input
              id="name"
              placeholder="আপনার পুরো নাম লিখুন"
              className="h-12 text-[18px] bg-stone-50 border-stone-300"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone" className="text-[18px] font-medium">
              মোবাইল নম্বর *
            </Label>
            <Input
              id="phone"
              type="tel"
              placeholder="01XXXXXXXXX"
              className="h-12 text-[18px] bg-stone-50 border-stone-300"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="address" className="text-[18px] font-medium">
              সম্পূর্ণ ঠিকানা *
            </Label>
            <Input
              id="address"
              placeholder="বাসা/রোড নম্বর, এলাকা, জেলা"
              className="h-12 text-[18px] bg-stone-50 border-stone-300"
            />
          </div>
        </div>

        {/* ডেলিভারি এরিয়া */}
        <div className="space-y-3">
          <Label className="text-[18px] font-semibold text-stone-800">
            ডেলিভারি এরিয়া
          </Label>
          <RadioGroup defaultValue="inside" className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <label className="flex items-center justify-between border border-stone-300 rounded-xl p-3.5 cursor-pointer bg-stone-50">
              <div className="flex items-center gap-2">
                <RadioGroupItem value="inside" id="area-inside" />
                <span className="text-[18px]">ঢাকার ভেতরে</span>
              </div>
              <span className="text-[18px] font-semibold">৳ 70</span>
            </label>
            <label className="flex items-center justify-between border border-stone-300 rounded-xl p-3.5 cursor-pointer bg-stone-50">
              <div className="flex items-center gap-2">
                <RadioGroupItem value="outside" id="area-outside" />
                <span className="text-[18px]">ঢাকার বাইরে</span>
              </div>
              <span className="text-[18px] font-semibold">৳ 130</span>
            </label>
          </RadioGroup>
        </div>

        {/* বিল সামারি */}
        <div className="border-t border-b border-stone-200 py-4 space-y-2 text-[18px]">
          <div className="flex justify-between text-stone-600">
            <span>সাবটোটাল</span>
            <span>৳ 520</span>
          </div>
          <div className="flex justify-between text-stone-600">
            <span>ডেলিভারি চার্জ</span>
            <span>৳ 70</span>
          </div>
          <div className="flex justify-between font-bold text-[22px] text-amber-950 pt-2">
            <span>সর্বমোট</span>
            <span>৳ 590</span>
          </div>
        </div>

        {/* অর্ডার বাটন */}
        <Button
          type="button"
          className="w-full h-14 text-[20px] font-bold bg-amber-800 hover:bg-amber-900 text-white rounded-xl shadow-md"
        >
          অর্ডার কনফার্ম করুন • ৳ 590
        </Button>

        {/* ট্রাস্ট ব্যাজ */}
        <div className="flex flex-wrap items-center justify-center gap-6 pt-1 text-stone-600 text-[18px]">
          <span className="flex items-center gap-2">
            <Truck className="w-5 h-5 text-amber-800" />
            ক্যাশ অন ডেলিভারি
          </span>
          <span className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-amber-800" />
            ১০০% খাঁটি গুড়
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
