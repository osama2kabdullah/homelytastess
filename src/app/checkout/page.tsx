"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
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
import { getDirectCheckoutItem, placeOrderAction } from "./actions";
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

  const directSlug = searchParams.get("product");
  const directQty = Math.max(1, Number(searchParams.get("qty") ?? "1") || 1);

  const [directItem, setDirectItem] = useState<CartItem | null>(null);
  const [loadingDirect, setLoadingDirect] = useState<boolean>(
    Boolean(directSlug)
  );

  useEffect(() => {
    let active = true;
    if (!directSlug) {
      setDirectItem(null);
      setLoadingDirect(false);
      return;
    }

    setLoadingDirect(true);
    getDirectCheckoutItem(directSlug, directQty)
      .then((item) => {
        if (active) setDirectItem(item);
      })
      .catch(() => {
        if (active) setDirectItem(null);
      })
      .finally(() => {
        if (active) setLoadingDirect(false);
      });

    return () => {
      active = false;
    };
  }, [directSlug, directQty]);

  const checkoutItems: CartItem[] = useMemo(() => {
    if (directSlug) {
      return directItem ? [directItem] : [];
    }
    return items;
  }, [directSlug, directItem, items]);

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (typeof navigator !== "undefined" && !navigator.onLine) {
      setError("আপনার ইন্টারনেট সংযোগ বিচ্ছিন্ন। সংযোগ চালু করে আবার চেষ্টা করুন।");
      return;
    }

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

    try {
      const result = await placeOrderAction({
        customerName: trimmedName,
        phone: cleanedPhone,
        deliveryZone,
        address: trimmedAddress,
        note: note.trim() || undefined,
        items: checkoutItems,
      });

      const order: CompletedOrder = {
        orderId: result.orderId,
        createdAt: result.createdAt,
        customerName: trimmedName,
        phone: cleanedPhone,
        deliveryZone,
        address: trimmedAddress,
        note: note.trim() || undefined,
        items: checkoutItems,
        subtotal: result.subtotal,
        deliveryCharge: result.deliveryCharge,
        total: result.total,
        paymentMethod: "cod",
      };

      saveCompletedOrder(order);

      if (!directSlug) {
        clearCart();
      }

      setConfirmedOrder(order);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      // Only reached if client network drops mid-request
      setError("ইন্টারনেট সংযোগে সমস্যা হয়েছে। সংযোগ যাচাই করে আবার চাপুন।");
    } finally {
      setSubmitting(false);
    }
  };

  if ((!isHydrated && !directSlug) || (directSlug && loadingDirect)) {
    return (
      <main className="mx-auto max-w-[1320px] px-4 py-8 sm:px-6 sm:py-10">
        <div className="h-8 w-48 animate-pulse rounded bg-muted" />
        <div className="mt-6 h-80 w-full animate-pulse rounded-[10px] bg-muted" />
      </main>
    );
  }

  if (confirmedOrder) {
    return (
      <main className="mx-auto max-w-[760px] px-4 py-6 sm:px-6 sm:py-12">
        <Card className="rounded-[12px] p-4 sm:p-6">
          <CardHeader className="items-center px-0 pt-1 text-center">
            <div className="mx-auto mb-2 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600">
              <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
            </div>

            <CardTitle className="mx-auto text-2xl font-bold leading-snug sm:text-3xl">
              ধন্যবাদ! অর্ডার গৃহীত হয়েছে
            </CardTitle>

            <CardDescription className="max-w-md pt-1 text-sm leading-relaxed">
              আমাদের প্রতিনিধি শীঘ্রই আপনার নম্বরে কল করে অর্ডারটি নিশ্চিত করবেন।
            </CardDescription>

            <div className="pt-3">
              <Badge
                variant="secondary"
                className="gap-1.5 rounded-full px-4 py-1.5 text-sm font-semibold"
              >
                <span>অর্ডার আইডি:</span>
                <span className="font-mono font-bold">
                  #{confirmedOrder.orderId}
                </span>
              </Badge>
            </div>
          </CardHeader>

          <CardContent className="space-y-6 px-0 pb-1">
            <Separator />

            <div className="grid grid-cols-1 gap-4 rounded-[10px] border border-border bg-muted/30 p-4 text-sm sm:grid-cols-2">
              <div className="space-y-0.5">
                <p className="text-xs text-muted-foreground sm:text-sm">
                  ক্রেতার নাম
                </p>
                <p className="font-semibold text-foreground">
                  {confirmedOrder.customerName}
                </p>
              </div>
              <div className="space-y-0.5">
                <p className="text-xs text-muted-foreground sm:text-sm">
                  মোবাইল নম্বর
                </p>
                <p className="font-semibold tabular-nums text-foreground">
                  {confirmedOrder.phone}
                </p>
              </div>
              <div className="space-y-0.5 sm:col-span-2">
                <p className="text-xs text-muted-foreground sm:text-sm">
                  ডেলিভারি ঠিকানা
                </p>
                <p className="font-semibold leading-relaxed text-foreground">
                  {confirmedOrder.address}
                </p>
              </div>
              {confirmedOrder.note && (
                <div className="space-y-0.5 sm:col-span-2">
                  <p className="text-xs text-muted-foreground sm:text-sm">
                    বিশেষ নির্দেশনা
                  </p>
                  <p className="font-medium leading-relaxed text-foreground">
                    {confirmedOrder.note}
                  </p>
                </div>
              )}
            </div>

            <div className="space-y-3">
              <h2 className="text-base font-bold text-foreground">
                অর্ডার বিবরণ
              </h2>

              <ul className="divide-y divide-border rounded-[10px] border border-border">
                {confirmedOrder.items.map((item) => (
                  <li
                    key={item.productId}
                    className="flex items-center justify-between gap-3 px-4 py-3 text-sm"
                  >
                    <span className="leading-snug text-foreground">
                      {item.name}{" "}
                      <span className="tabular-nums text-muted-foreground">
                        ({toBanglaDigits(item.quantity)} {item.unit})
                      </span>
                    </span>
                    <span className="shrink-0 font-semibold tabular-nums text-foreground">
                      {formatBDT(item.price * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="space-y-2 pt-2 text-sm">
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
                <div className="flex justify-between border-t border-border pt-2.5 text-base font-bold text-foreground">
                  <span>সর্বমোট (ক্যাশ অন ডেলিভারি)</span>
                  <span className="tabular-nums">
                    {formatBDT(confirmedOrder.total)}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex justify-center pt-2">
              <Button
                nativeButton={false}
                render={<Link href="/products/all" />}
                size="lg"
                className="h-11 w-full rounded-[8px] px-6 text-sm font-semibold sm:w-auto"
              >
                আরও পণ্য দেখুন
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    );
  }

  if (checkoutItems.length === 0) {
    return (
      <main className="mx-auto max-w-[1320px] px-4 py-14 text-center sm:px-6">
        <h1 className="text-xl font-bold text-foreground sm:text-2xl">
          চেকআউট করার মতো কোনো পণ্য নেই
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          আগে আপনার পছন্দের পণ্যটি ব্যাগে যোগ করুন।
        </p>
        <Button
          nativeButton={false}
          render={<Link href="/products/all" />}
          size="lg"
          className="mt-6 h-11 rounded-[8px] px-6 text-sm font-semibold"
        >
          পণ্য দেখুন
        </Button>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-[1320px] px-4 py-6 pb-28 sm:px-6 sm:py-10 lg:pb-12">
      <div className="mb-4 sm:mb-5">
        <Button
          nativeButton={false}
          render={
            <Link href={directSlug ? `/products/${directSlug}` : "/cart"} />
          }
          variant="ghost"
          size="sm"
          className="h-10 gap-2 rounded-[8px] px-2.5 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{directSlug ? "পণ্যে ফিরে যান" : "ব্যাগে ফিরে যান"}</span>
        </Button>
      </div>

      <div className="mb-6 space-y-1.5">
        <h1 className="text-2xl font-bold leading-snug text-foreground sm:text-3xl">
          অর্ডার সম্পন্ন করুন
        </h1>
        <p className="text-sm leading-relaxed text-muted-foreground">
          কোনো অগ্রিম পেমেন্ট ছাড়াই ক্যাশ অন ডেলিভারিতে অর্ডার কনফার্ম করুন।
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-8"
      >
        <Card className="rounded-[12px] lg:col-span-7">
          <CardHeader className="px-4 pt-5 pb-3 sm:px-6 sm:pt-6">
            <CardTitle className="text-base font-bold sm:text-lg">
              ডেলিভারি তথ্য দিন
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-5 px-4 pb-5 sm:px-6 sm:pb-6">
            {error && (
              <Alert variant="destructive" className="rounded-[8px] p-3.5">
                <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <AlertDescription className="text-sm font-medium leading-snug">
                  {error}
                </AlertDescription>
              </Alert>
            )}

            <div className="space-y-2">
              <Label
                htmlFor="customerName"
                className="flex items-center gap-1.5 text-sm font-semibold"
              >
                <User className="h-4 w-4 text-muted-foreground" />
                <span>আপনার নাম *</span>
              </Label>
              <Input
                id="customerName"
                type="text"
                autoComplete="name"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="h-12 rounded-[8px] px-3.5 text-base"
              />
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="customerPhone"
                className="flex items-center gap-1.5 text-sm font-semibold"
              >
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span>মোবাইল নম্বর *</span>
              </Label>
              <Input
                id="customerPhone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="h-12 rounded-[8px] px-3.5 text-base tabular-nums"
              />
            </div>

            <div className="space-y-2.5">
              <span className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
                <Truck className="h-4 w-4 text-muted-foreground" />
                <span>ডেলিভারি এলাকা *</span>
              </span>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {(["dhaka", "outside"] as const).map((zone) => {
                  const selected = deliveryZone === zone;
                  const info = DELIVERY_RATES[zone];
                  return (
                    <button
                      key={zone}
                      type="button"
                      onClick={() => setDeliveryZone(zone)}
                      className={`flex min-h-[52px] items-center justify-between gap-3 rounded-[10px] border px-4 py-3 text-left transition-colors ${
                        selected
                          ? "border-foreground bg-muted/60 ring-1 ring-foreground"
                          : "border-border bg-background hover:bg-muted/30"
                      }`}
                    >
                      <span className="text-sm font-medium leading-snug text-foreground">
                        {info.label}
                      </span>
                      <span className="shrink-0 text-sm font-bold tabular-nums text-foreground">
                        {formatBDT(info.fee)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="customerAddress"
                className="flex items-center gap-1.5 text-sm font-semibold"
              >
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <span>পূর্ণ ঠিকানা *</span>
              </Label>
              <Textarea
                id="customerAddress"
                rows={3}
                autoComplete="street-address"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="বাসা/হোল্ডিং, রোড/গ্রাম, থানা ও জেলার নাম লিখুন"
                className="min-h-[96px] rounded-[8px] p-3.5 text-base leading-relaxed"
              />
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="orderNote"
                className="block text-sm font-semibold"
              >
                বিশেষ নির্দেশনা (ঐচ্ছিক)
              </Label>
              <Input
                id="orderNote"
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="যেমন: বিকেলে ডেলিভারি দিলে ভালো হয়"
                className="h-11 rounded-[8px] px-3.5 text-base"
              />
            </div>
          </CardContent>
        </Card>

        <aside className="lg:sticky lg:top-20 lg:col-span-5">
          <Card className="rounded-[12px] bg-muted/30">
            <CardHeader className="px-4 pt-5 pb-3 sm:px-6 sm:pt-6">
              <CardTitle className="text-base font-bold sm:text-lg">
                আপনার অর্ডার তালিকা
              </CardTitle>
            </CardHeader>

            <CardContent className="space-y-4 px-4 pb-5 sm:space-y-5 sm:px-6 sm:pb-6">
              <ul className="space-y-3">
                {checkoutItems.map((item) => (
                  <li
                    key={item.productId}
                    className="flex items-center gap-3.5 rounded-[10px] border border-border bg-background p-3"
                  >
                    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-[8px] border border-border bg-muted">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <p className="truncate text-sm font-semibold text-foreground">
                        {item.name}
                      </p>
                      <p className="text-xs tabular-nums text-muted-foreground sm:text-sm">
                        {formatBDT(item.price)} × {toBanglaDigits(item.quantity)}{" "}
                        {item.unit}
                      </p>
                    </div>
                    <span className="shrink-0 text-sm font-bold tabular-nums text-foreground">
                      {formatBDT(item.price * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>

              <Separator />

              <div className="space-y-2.5 text-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-muted-foreground">পণ্যের মোট মূল্য</span>
                  <span className="font-medium tabular-nums text-foreground">
                    {formatBDT(subtotal)}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="text-muted-foreground">
                    ডেলিভারি চার্জ ({DELIVERY_RATES[deliveryZone].label})
                  </span>
                  <span className="shrink-0 font-medium tabular-nums text-foreground">
                    {formatBDT(deliveryCharge)}
                  </span>
                </div>
              </div>

              <Separator />

              <div className="flex items-center justify-between gap-2">
                <span className="text-base font-bold text-foreground">
                  সর্বমোট পরিশোধযোগ্য
                </span>
                <span className="text-xl font-bold tabular-nums text-foreground">
                  {formatBDT(grandTotal)}
                </span>
              </div>

              <div className="flex items-center gap-3 rounded-[10px] border border-border bg-background px-4 py-3 text-sm leading-snug text-foreground">
                <ShieldCheck
                  className="h-5 w-5 shrink-0 text-emerald-600"
                  aria-hidden="true"
                />
                <span>
                  <strong>ক্যাশ অন ডেলিভারি (হাতে পেয়ে টাকা)</strong>
                </span>
              </div>

              <Button
                type="submit"
                size="lg"
                disabled={submitting}
                className="h-12 w-full rounded-[8px] px-4 text-base font-semibold"
              >
                <CheckCircle2
                  className="mr-1.5 h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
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
        <main className="mx-auto max-w-[1320px] px-4 py-8 sm:px-6 sm:py-10">
          <div className="h-8 w-48 animate-pulse rounded bg-muted" />
          <div className="mt-6 h-80 w-full animate-pulse rounded-[10px] bg-muted" />
        </main>
      }
    >
      <CheckoutContent />
    </Suspense>
  );
}
