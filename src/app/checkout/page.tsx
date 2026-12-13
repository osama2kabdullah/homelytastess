"use client";

import { Suspense, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  MapPin,
  Phone,
  ShieldCheck,
  Truck,
  User,
} from "lucide-react";
import { ALL_PRODUCTS } from "@/data/products";
import { CartItem, CompletedOrder, useCart } from "@/context/cart-context";
import { formatBDT, toBanglaDigits } from "@/lib/format";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";

const DELIVERY_RATES = {
  dhaka: { label: "ঢাকা সিটির ভেতরে", fee: 70 },
  outside: { label: "ঢাকার বাইরে (সারা বাংলাদেশ)", fee: 130 },
} as const;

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

function CheckoutContent() {
  const searchParams = useSearchParams();
  const { items, isHydrated, clearCart, saveCompletedOrder } = useCart();

  // Support direct "Order Now" via ?product=slug&qty=1 as well as standard cart
  const directSlug = searchParams.get("product");
  const directQty = Math.max(1, Number(searchParams.get("qty") ?? "1") || 1);

  const checkoutItems: CartItem[] = useMemo(() => {
    if (directSlug) {
      const found = ALL_PRODUCTS.find((p) => p.slug === directSlug);
      if (found) {
        return [
          {
            productId: found.id,
            slug: found.slug,
            name: found.name,
            price: found.price,
            unit: found.unit,
            image: found.image,
            quantity: directQty,
          },
        ];
      }
    }
    return items;
  }, [directSlug, directQty, items]);

  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [deliveryZone, setDeliveryZone] = useState<"dhaka" | "outside">(
    "dhaka"
  );
  const [address, setAddress] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<CompletedOrder | null>(
    null
  );

  const subtotal = useMemo(
    () =>
      checkoutItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      ),
    [checkoutItems]
  );

  const deliveryCharge = DELIVERY_RATES[deliveryZone].fee;
  const grandTotal = subtotal + deliveryCharge;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedName = customerName.trim();
    const cleanedPhone = normalizeBanglaDigitsToEnglish(phone).replace(
      /[\s-]/g,
      ""
    );
    const trimmedAddress = address.trim();

    if (trimmedName.length < 2) {
      setError("অনুগ্রহ করে আপনার পুরো নাম লিখুন।");
      return;
    }

    if (!/^(\+?88)?01[3-9]\d{8}$/.test(cleanedPhone)) {
      setError("সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন (যেমন: 017XXXXXXXX)।");
      return;
    }

    if (trimmedAddress.length < 8) {
      setError("পূর্ণ ডেলিভারি ঠিকানা লিখুন (বাসা/রোড, থানা ও জেলা)।");
      return;
    }

    if (checkoutItems.length === 0) {
      setError("অর্ডার করার জন্য অন্তত একটি পণ্য নির্বাচন করুন।");
      return;
    }

    setSubmitting(true);

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const order: CompletedOrder = {
      orderId: `GS-${randomCode}`,
      createdAt: new Date().toISOString(),
      customerName: trimmedName,
      phone: cleanedPhone,
      deliveryZone,
      address: trimmedAddress,
      note: note.trim() || undefined,
      items: checkoutItems,
      subtotal,
      deliveryCharge,
      total: grandTotal,
      paymentMethod: "cod",
    };

    saveCompletedOrder(order);

    if (!directSlug) {
      clearCart();
    }

    setConfirmedOrder(order);
    setSubmitting(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!isHydrated && !directSlug) {
    return (
      <main className="mx-auto max-w-[1320px] px-3 py-10 sm:px-6">
        <div className="h-8 w-48 animate-pulse rounded bg-muted" />
        <div className="mt-6 h-80 w-full animate-pulse rounded-[10px] bg-muted" />
      </main>
    );
  }

  // Toggle View 1: Order Confirmation Section on Same Page
  if (confirmedOrder) {
    return (
      <main className="mx-auto max-w-[760px] px-3 py-8 sm:px-6 sm:py-12">
        <Card className="rounded-[10px] p-2 sm:p-4">
          <CardHeader className="items-center text-center">
            <div className="mb-2 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600">
              <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
            </div>

            <CardTitle className="mx-auto text-2xl font-bold sm:text-3xl">
              ধন্যবাদ! অর্ডার গৃহীত হয়েছে
            </CardTitle>

            <CardDescription className="max-w-md text-xs leading-relaxed sm:text-sm">
              আমাদের প্রতিনিধি শীঘ্রই আপনার নম্বরে কল করে অর্ডারটি নিশ্চিত করবেন।
            </CardDescription>

            <div className="pt-2">
              <Badge
                variant="secondary"
                className="gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold sm:text-sm"
              >
                <span>অর্ডার আইডি:</span>
                <span className="font-mono font-bold">
                  #{confirmedOrder.orderId}
                </span>
              </Badge>
            </div>
          </CardHeader>

          <CardContent className="space-y-6">
            <Separator />

            {/* Customer & Delivery Summary */}
            <div className="grid grid-cols-1 gap-4 rounded-[8px] border border-border bg-muted/30 p-4 text-xs sm:grid-cols-2 sm:text-sm">
              <div>
                <p className="text-muted-foreground">ক্রেতার নাম</p>
                <p className="font-semibold text-foreground">
                  {confirmedOrder.customerName}
                </p>
              </div>
              <div>
                <p className="text-muted-foreground">মোবাইল নম্বর</p>
                <p className="font-semibold tabular-nums text-foreground">
                  {confirmedOrder.phone}
                </p>
              </div>
              <div className="sm:col-span-2">
                <p className="text-muted-foreground">ডেলিভারি ঠিকানা</p>
                <p className="font-semibold text-foreground">
                  {confirmedOrder.address}
                </p>
              </div>
              {confirmedOrder.note && (
                <div className="sm:col-span-2">
                  <p className="text-muted-foreground">বিশেষ নির্দেশনা</p>
                  <p className="font-medium text-foreground">
                    {confirmedOrder.note}
                  </p>
                </div>
              )}
            </div>

            {/* Itemized Receipt */}
            <div className="space-y-2.5">
              <h2 className="text-sm font-bold text-foreground sm:text-base">
                অর্ডার বিবরণ
              </h2>

              <ul className="divide-y divide-border rounded-[8px] border border-border">
                {confirmedOrder.items.map((item) => (
                  <li
                    key={item.productId}
                    className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs sm:text-sm"
                  >
                    <span className="text-foreground">
                      {item.name}{" "}
                      <span className="tabular-nums text-muted-foreground">
                        ({toBanglaDigits(item.quantity)} {item.unit})
                      </span>
                    </span>
                    <span className="font-semibold tabular-nums text-foreground">
                      {formatBDT(item.price * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="space-y-1.5 pt-2 text-xs sm:text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>পণ্যের মূল্য</span>
                  <span className="tabular-nums">
                    {formatBDT(confirmedOrder.subtotal)}
                  </span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>ডেলিভারি চার্জ</span>
                  <span className="tabular-nums">
                    {formatBDT(confirmedOrder.deliveryCharge)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-border pt-2 text-sm font-bold text-foreground sm:text-base">
                  <span>সর্বমোট (ক্যাশ অন ডেলিভারি)</span>
                  <span className="tabular-nums">
                    {formatBDT(confirmedOrder.total)}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex justify-center pt-2">
              <Button asChild size="lg" className="h-10 rounded-[8px] px-5 text-sm">
                <Link href="/products/all">আরও পণ্য দেখুন</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    );
  }

  // Empty Checkout State
  if (checkoutItems.length === 0) {
    return (
      <main className="mx-auto max-w-[1320px] px-3 py-14 text-center sm:px-6">
        <h1 className="text-xl font-bold text-foreground sm:text-2xl">
          চেকআউট করার মতো কোনো পণ্য নেই
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          আগে আপনার পছন্দের পণ্যটি ব্যাগে যোগ করুন।
        </p>
        <Button asChild size="lg" className="mt-5 h-10 rounded-[8px] px-5 text-sm">
          <Link href="/products/all">পণ্য দেখুন</Link>
        </Button>
      </main>
    );
  }

  // Toggle View 2: Checkout Form Section
  return (
    <main className="mx-auto max-w-[1320px] px-3 py-6 sm:px-6 sm:py-10">
      <div className="mb-5">
        <Button
          asChild
          variant="ghost"
          size="sm"
          className="h-9 gap-1.5 rounded-[8px] px-2 text-xs font-medium text-muted-foreground hover:text-foreground sm:text-sm"
        >
          <Link className="flex items-center gap-1.5" href={directSlug ? `/products/${directSlug}` : "/cart"}>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{directSlug ? "পণ্যে ফিরে যান" : "ব্যাগে ফিরে যান"}</span>
          </Link>
        </Button>
      </div>

      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
          অর্ডার সম্পন্ন করুন
        </h1>
        <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
          কোনো অগ্রিম পেমেন্ট ছাড়াই ক্যাশ অন ডেলিভারিতে অর্ডার কনফার্ম করুন।
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-8"
      >
        {/* Left: Customer Delivery Information */}
        <Card className="rounded-[10px] lg:col-span-7">
          <CardHeader>
            <CardTitle className="text-base font-bold sm:text-lg">
              ডেলিভারি তথ্য দিন
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-5">
            {error && (
              <Alert variant="destructive" className="rounded-[8px]">
                <AlertCircle className="h-4 w-4" aria-hidden="true" />
                <AlertDescription className="text-xs font-medium sm:text-sm">
                  {error}
                </AlertDescription>
              </Alert>
            )}

            {/* Customer Name */}
            <div className="space-y-1.5">
              <Label
                htmlFor="customerName"
                className="flex items-center gap-1.5 text-xs font-semibold sm:text-sm"
              >
                <User className="h-3.5 w-3.5 text-muted-foreground" />
                <span>আপনার নাম *</span>
              </Label>
              <Input
                id="customerName"
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="h-11 rounded-[8px]"
              />
            </div>

            {/* Mobile Number */}
            <div className="space-y-1.5">
              <Label
                htmlFor="customerPhone"
                className="flex items-center gap-1.5 text-xs font-semibold sm:text-sm"
              >
                <Phone className="h-3.5 w-3.5 text-muted-foreground" />
                <span>মোবাইল নম্বর *</span>
              </Label>
              <Input
                id="customerPhone"
                type="tel"
                inputMode="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="h-11 rounded-[8px] tabular-nums"
              />
            </div>

            {/* Delivery Area */}
            <div className="space-y-2">
              <span className="flex items-center gap-1.5 text-xs font-semibold text-foreground sm:text-sm">
                <Truck className="h-3.5 w-3.5 text-muted-foreground" />
                <span>ডেলিভারি এলাকা *</span>
              </span>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {(["dhaka", "outside"] as const).map((zone) => {
                  const selected = deliveryZone === zone;
                  const info = DELIVERY_RATES[zone];
                  return (
                    <button
                      key={zone}
                      type="button"
                      onClick={() => setDeliveryZone(zone)}
                      className={`flex items-center justify-between rounded-[8px] border px-3.5 py-3 text-left transition-colors ${
                        selected
                          ? "border-foreground bg-muted/60"
                          : "border-border bg-background hover:bg-muted/30"
                      }`}
                    >
                      <span className="text-xs font-medium text-foreground sm:text-sm">
                        {info.label}
                      </span>
                      <span className="text-xs font-bold tabular-nums text-foreground sm:text-sm">
                        {formatBDT(info.fee)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Full Address */}
            <div className="space-y-1.5">
              <Label
                htmlFor="customerAddress"
                className="flex items-center gap-1.5 text-xs font-semibold sm:text-sm"
              >
                <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
                <span>পূর্ণ ঠিকানা *</span>
              </Label>
              <Textarea
                id="customerAddress"
                rows={3}
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="বাসা/হোল্ডিং, রোড/গ্রাম, থানা ও জেলার নাম লিখুন"
                className="rounded-[8px] p-3.5"
              />
            </div>

            {/* Optional Note */}
            <div className="space-y-1.5">
              <Label
                htmlFor="orderNote"
                className="block text-xs font-semibold sm:text-sm"
              >
                বিশেষ নির্দেশনা (ঐচ্ছিক)
              </Label>
              <Input
                id="orderNote"
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="যেমন: বিকেলে ডেলিভারি দিলে ভালো হয়"
                className="h-10 rounded-[8px]"
              />
            </div>
          </CardContent>
        </Card>

        {/* Right: Order Summary & COD Confirm */}
        <aside className="lg:sticky lg:top-20 lg:col-span-5">
          <Card className="rounded-[10px] bg-muted/30">
            <CardHeader>
              <CardTitle className="text-base font-bold sm:text-lg">
                আপনার অর্ডার তালিকা
              </CardTitle>
            </CardHeader>

            <CardContent className="space-y-4">
              <ul className="space-y-2.5">
                {checkoutItems.map((item) => (
                  <li
                    key={item.productId}
                    className="flex items-center gap-3 rounded-[8px] border border-border bg-background p-2.5"
                  >
                    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded border border-border bg-muted">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-semibold text-foreground sm:text-sm">
                        {item.name}
                      </p>
                      <p className="text-[11px] tabular-nums text-muted-foreground sm:text-xs">
                        {formatBDT(item.price)} × {toBanglaDigits(item.quantity)}{" "}
                        {item.unit}
                      </p>
                    </div>
                    <span className="text-xs font-bold tabular-nums text-foreground sm:text-sm">
                      {formatBDT(item.price * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>

              <Separator />

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">পণ্যের মোট মূল্য</span>
                  <span className="font-medium tabular-nums text-foreground">
                    {formatBDT(subtotal)}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    ডেলিভারি চার্জ ({DELIVERY_RATES[deliveryZone].label})
                  </span>
                  <span className="font-medium tabular-nums text-foreground">
                    {formatBDT(deliveryCharge)}
                  </span>
                </div>
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-foreground sm:text-base">
                  সর্বমোট পরিশোধযোগ্য
                </span>
                <span className="text-xl font-bold tabular-nums text-foreground">
                  {formatBDT(grandTotal)}
                </span>
              </div>

              {/* Payment Method Badge */}
              <div className="flex items-center gap-2.5 rounded-[8px] border border-border bg-background px-3.5 py-2.5 text-xs text-foreground sm:text-sm">
                <ShieldCheck
                  className="h-4 w-4 shrink-0 text-emerald-600"
                  aria-hidden="true"
                />
                <span>
                  পেমেন্ট পদ্ধতি:{" "}
                  <strong>ক্যাশ অন ডেলিভারি (হাতে পেয়ে টাকা)</strong>
                </span>
              </div>

              <Button
                type="submit"
                size="lg"
                disabled={submitting}
                className="h-12 w-full rounded-[8px] text-sm font-semibold sm:text-base"
              >
                <CheckCircle2 className="mr-1.5 h-4 w-4" aria-hidden="true" />
                <span>
                  {submitting
                    ? "অর্ডার কনফার্ম হচ্ছে..."
                    : `অর্ডার কনফার্ম করুন (${formatBDT(grandTotal)})`}
                </span>
              </Button>
            </CardContent>
          </Card>
        </aside>
      </form>
    </main>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense
      fallback={
        <main className="mx-auto max-w-[1320px] px-3 py-10 sm:px-6">
          <div className="h-8 w-48 animate-pulse rounded bg-muted" />
          <div className="mt-6 h-80 w-full animate-pulse rounded-[10px] bg-muted" />
        </main>
      }
    >
      <CheckoutContent />
    </Suspense>
  );
}
