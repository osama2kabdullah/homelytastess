"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Minus,
  PhoneCall,
  Plus,
} from "lucide-react";

import { placeOrderAction } from "@/app/checkout/actions";
import { FIXED_DELIVERY_CHARGE } from "@/lib/delivery";
import {  } from "@/lib/format";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export interface LandingProductConfig {
  productId: string;
  slug: string;
  name: string;
  price: number;
  unit: string;
  image: string;
}

interface LandingOrderData {
  orderId: string;
  createdAt: string;
  customerName: string;
  phone: string;
  address: string;
  note?: string;
  quantity: number;
  unitPrice: number;
  subtotal: number;
  deliveryCharge: number;
  total: number;
}

interface CheckoutFormProps {
  product: LandingProductConfig;
  whatsappNumber: string;
  displayPhone: string;
  unitPrice?: number;
}

function normalizeBanglaDigitsToEnglish(input: string): string {
  const map: Record<string, string> = {
    "০": "0",
    "১": "1",
    "২": "2",
    "৩": "3",
    "৪": "4",
    "৫": "5",
    "৬": "6",
    "৭": "7",
    "৮": "8",
    "৯": "9",
  };
  return input.replace(/[০-৯]/g, (d) => map[d] ?? d);
}

export default function CheckoutForm({
  product,
  whatsappNumber,
  displayPhone,
  unitPrice = 650,
}: CheckoutFormProps) {
  const effectiveUnitPrice = product?.price ?? unitPrice;
  const [quantity, setQuantity] = useState<number>(1);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    note: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<LandingOrderData | null>(
    null
  );

  const errorRef = useRef<HTMLDivElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const phoneInputRef = useRef<HTMLInputElement>(null);
  const addressInputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (error && errorRef.current) {
      errorRef.current.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  }, [error]);

  const deliveryCharge = FIXED_DELIVERY_CHARGE ?? 130;
  const subtotal = effectiveUnitPrice * quantity;
  const total = subtotal + deliveryCharge;

  const showErrorAndFocus = (
    message: string,
    inputRef?: React.RefObject<HTMLInputElement | HTMLTextAreaElement | null>
  ) => {
    setError(message);
    if (inputRef?.current) {
      inputRef.current.focus({ preventScroll: true });
    }
    if (error === message && errorRef.current) {
      errorRef.current.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  };

  const handleOrderSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (typeof navigator !== "undefined" && !navigator.onLine) {
      showErrorAndFocus(
        "আপনার ইন্টারনেট সংযোগ বিচ্ছিন্ন। সংযোগ চালু করে আবার চেষ্টা করুন।"
      );
      return;
    }

    const trimmedName = formData.name.trim();
    const cleanedPhone = normalizeBanglaDigitsToEnglish(formData.phone).replace(
      /[\s-]/g,
      ""
    );
    const trimmedAddress = formData.address.trim();

    if (trimmedName.length < 2) {
      showErrorAndFocus("অনুগ্রহ করে আপনার পুরো নাম লিখুন।", nameInputRef);
      return;
    }

    if (!/^(\+?88)?01[3-9]\d{8}$/.test(cleanedPhone)) {
      showErrorAndFocus(
        "সঠিক 11 ডিজিটের মোবাইল নম্বর দিন (যেমন: 017XXXXXXXX)।",
        phoneInputRef
      );
      return;
    }

    if (trimmedAddress.length < 8) {
      showErrorAndFocus(
        "পূর্ণ ডেলিভারি ঠিকানা লিখুন (বাসা/রোড, থানা ও জেলা)।",
        addressInputRef
      );
      return;
    }

    setSubmitting(true);

    try {
      const result = await placeOrderAction({
        customerName: trimmedName,
        phone: cleanedPhone,
        address: trimmedAddress,
        note: formData.note.trim() || undefined,
        items: [
          {
            productId: product.productId,
            slug: product.slug,
            name: product.name,
            price: effectiveUnitPrice,
            unit: product.unit,
            image: product.image,
            quantity,
          },
        ],
      });

      const order: LandingOrderData = {
        orderId: result.orderId,
        createdAt: result.createdAt,
        customerName: trimmedName,
        phone: cleanedPhone,
        address: trimmedAddress,
        note: formData.note.trim() || undefined,
        quantity,
        unitPrice: effectiveUnitPrice,
        subtotal: result.subtotal,
        deliveryCharge: result.deliveryCharge,
        total: result.total,
      };

      setConfirmedOrder(order);
      document
        .getElementById("checkout-section")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch {
      showErrorAndFocus(
        "ইন্টারনেট সংযোগে সমস্যা হয়েছে। সংযোগ যাচাই করে আবার চাপুন।"
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmedOrder) {
    return (
      <Card className="border-2 border-emerald-600 shadow-lg rounded-xl sm:rounded-2xl bg-white overflow-hidden">
        <CardHeader className="border-b border-emerald-100 text-center p-3.5 sm:p-6 pb-3 sm:pb-4">
          <div className="mx-auto mb-1.5 sm:mb-2 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-emerald-600/15 text-emerald-700">
            <CheckCircle2 className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true" />
          </div>
          <CardTitle className="text-lg sm:text-2xl font-extrabold text-stone-900">
            Order Confirmed!
          </CardTitle>
          <CardDescription className="text-xs sm:text-sm text-stone-600">
            আমাদের প্রতিনিধি শীঘ্রই আপনার নম্বরে কল করে অর্ডারটি নিশ্চিত করবেন।
          </CardDescription>
          <div className="pt-1.5 sm:pt-2">
            <Badge
              variant="secondary"
              className="gap-1.5 rounded-full px-3 py-0.5 sm:px-3.5 sm:py-1 text-xs sm:text-sm font-semibold"
            >
              <span>Order ID:</span>
              <span className="font-mono font-bold">
                #{confirmedOrder.orderId}
              </span>
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="p-3.5 sm:p-6 pt-3 sm:pt-4 space-y-3 sm:space-y-4 text-xs sm:text-sm">
          <div className="space-y-2 rounded-lg sm:rounded-xl border border-stone-200 bg-stone-50/80 p-2.5 sm:p-3.5">
            <div>
              <p className="text-xs text-stone-500">Full Name</p>
              <p className="font-bold text-stone-900">
                {confirmedOrder.customerName}
              </p>
            </div>
            <div>
              <p className="text-xs text-stone-500">Mobile Number</p>
              <p className="font-bold tabular-nums text-stone-900">
                {confirmedOrder.phone}
              </p>
            </div>
            <div>
              <p className="text-xs text-stone-500">Delivery Address</p>
              <p className="font-semibold leading-relaxed text-stone-900">
                {confirmedOrder.address}
              </p>
            </div>
            {confirmedOrder.note && (
              <div>
                <p className="text-xs text-stone-500">Order Note</p>
                <p className="font-medium leading-relaxed text-stone-800">
                  {confirmedOrder.note}
                </p>
              </div>
            )}
          </div>

          <div className="rounded-lg sm:rounded-xl border border-stone-200 p-2.5 sm:p-3.5 space-y-1.5 sm:space-y-2">
            <div className="flex justify-between font-semibold text-stone-900">
              <span>
                {product.name} ({confirmedOrder.quantity} {product.unit})
              </span>
              <span className="tabular-nums">
                {(confirmedOrder.subtotal)}
              </span>
            </div>
            <div className="flex justify-between text-stone-600">
              <span>Delivery Cherge</span>
              <span className="tabular-nums">
                {(confirmedOrder.deliveryCharge)}
              </span>
            </div>
            <Separator />
            <div className="flex justify-between text-sm sm:text-base font-extrabold text-stone-900">
              <span>Total</span>
              <span className="tabular-nums text-amber-800">
                {(confirmedOrder.total)}
              </span>
            </div>
          </div>

          <Button
            type="button"
            variant="outline"
            onClick={() => {
              setConfirmedOrder(null);
              setQuantity(1);
              setFormData({ name: "", phone: "", address: "", note: "" });
              setError(null);
            }}
            className="w-full h-10 sm:h-11 text-xs sm:text-sm rounded-lg sm:rounded-xl font-bold"
          >
            আরও একটি অর্ডার করুন
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-2 border-amber-700 shadow-lg rounded-xl sm:rounded-2xl bg-white overflow-hidden">
      <CardContent className="px-3.5 pt-0 pb-3.5 sm:px-6 sm:pt-0 sm:pb-6">
        <form onSubmit={handleOrderSubmit} noValidate className="space-y-3 sm:space-y-4">
          <div ref={errorRef} className="scroll-mt-20 sm:scroll-mt-24">
            {error && (
              <Alert variant="destructive" className="rounded-lg sm:rounded-xl p-2.5 sm:p-3">
                <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <AlertDescription className="text-xs sm:text-sm font-medium leading-snug">
                  {error}
                </AlertDescription>
              </Alert>
            )}
          </div>

          {/* Customer Name */}
          <div className="space-y-1 sm:space-y-1.5">
            <Label
              htmlFor="name"
              className="flex items-center gap-1.5 text-xs sm:text-sm font-bold text-stone-700"
            >
              <span>Full Name *</span>
            </Label>
            <Input
              ref={nameInputRef}
              id="name"
              type="text"
              autoComplete="name"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="h-9 sm:h-10 text-sm border-stone-300 focus-visible:ring-amber-700"
            />
          </div>

          {/* Customer Phone */}
          <div className="space-y-1 sm:space-y-1.5">
            <Label
              htmlFor="phone"
              className="flex items-center gap-1.5 text-xs sm:text-sm font-bold text-stone-700"
            >
              <span>Mobile Number *</span>
            </Label>
            <Input
              ref={phoneInputRef}
              id="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              required
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="h-9 sm:h-10 text-sm border-stone-300 focus-visible:ring-amber-700 tabular-nums"
            />
          </div>

          {/* Customer Address */}
          <div className="space-y-1 sm:space-y-1.5">
            <Label
              htmlFor="address"
              className="flex items-center gap-1.5 text-xs sm:text-sm font-bold text-stone-700"
            >
              <span>Delivery Address *</span>
            </Label>
            <Textarea
              ref={addressInputRef}
              id="address"
              rows={2}
              autoComplete="street-address"
              required
              placeholder="বাসা/গ্রাম, থানা ও জেলার নাম লিখুন"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              className="text-sm border-stone-300 focus-visible:ring-amber-700 resize-none"
            />
          </div>

          {/* Order Note */}
          <div className="space-y-1 sm:space-y-1.5">
            <Label htmlFor="note" className="text-xs sm:text-sm font-bold text-stone-700">
              Order Note (optional)
            </Label>
            <Input
              id="note"
              type="text"
              placeholder="যেমন: বিকেলে ডেলিভারি দিলে ভালো হয়"
              value={formData.note}
              onChange={(e) => setFormData({ ...formData, note: e.target.value })}
              className="h-9 sm:h-10 text-sm border-stone-300 focus-visible:ring-amber-700"
            />
          </div>

          {/* Product & Quantity Selector */}
          <div className="bg-amber-50/80 border border-amber-200/70 p-2.5 sm:p-3.5 rounded-lg sm:rounded-xl flex items-center justify-between gap-2">
            <div>
              <p className="text-xs sm:text-sm font-bold text-stone-900">{product.name}</p>
            </div>

            <div className="flex items-center gap-1 sm:gap-1.5 bg-white border border-amber-200 rounded-lg p-0.5 sm:p-1">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="h-7 w-7 rounded bg-stone-100 hover:bg-stone-200 text-stone-700"
                aria-label="পরিমাণ কমান"
              >
                <Minus className="w-3.5 h-3.5" />
              </Button>
              <span className="w-10 sm:w-12 text-center text-xs sm:text-sm font-bold tabular-nums">
                {quantity} {product.unit}
              </span>
              <Button
                type="button"
                size="icon"
                onClick={() => setQuantity((q) => q + 1)}
                className="h-7 w-7 rounded bg-amber-700 hover:bg-amber-800 text-white"
                aria-label="পরিমাণ বাড়ান"
              >
                <Plus className="w-3.5 h-3.5" />
              </Button>
            </div>
          </div>

          {/* Order Summary */}
          <div className="bg-stone-50 rounded-lg sm:rounded-xl p-2.5 sm:p-3.5 space-y-1.5 sm:space-y-2 text-xs sm:text-sm border border-stone-200">
            <div className="flex justify-between text-stone-600">
              <span>
                Subtotal ({quantity} {product.unit})
              </span>
              <span className="tabular-nums">{(subtotal)}</span>
            </div>
            <div className="flex justify-between text-stone-600">
              <span>Delivery Charge</span>
              <span className="tabular-nums">{(deliveryCharge)}</span>
            </div>
            <Separator />
            <div className="flex justify-between font-extrabold text-stone-900 text-sm sm:text-base">
              <span>Total</span>
              <span className="text-amber-800 tabular-nums">
                {(total)}
              </span>
            </div>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            size="lg"
            disabled={submitting}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm sm:text-base h-10 sm:h-12 rounded-lg sm:rounded-xl shadow-md"
          >
            {submitting
              ? "Order Placing..."
              : `Place Order (${(total)})`}
          </Button>
        </form>

        {/* Direct Phone Call Link */}
        <div className="border-t border-stone-100 mt-3 sm:mt-4 pt-3 sm:pt-4 text-center">
          <p className="text-xs sm:text-sm text-stone-500">যেকোনো প্রয়োজনে সরাসরি কথা বলুন</p>
          <a
            href={`tel:+${whatsappNumber}`}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-amber-800 hover:underline mt-0.5 sm:mt-1"
          >
            <PhoneCall className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            {displayPhone}
          </a>
        </div>
      </CardContent>
    </Card>
  );
}