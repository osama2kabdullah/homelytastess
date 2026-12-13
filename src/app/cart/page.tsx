"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from "lucide-react";
import { useCart } from "@/context/cart-context";
import { formatBDT, toBanglaDigits } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export default function CartPage() {
  const {
    items,
    totalItems,
    subtotal,
    isHydrated,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  if (!isHydrated) {
    return (
      <main className="mx-auto max-w-[1320px] px-3 py-10 sm:px-6">
        <div className="h-8 w-44 animate-pulse rounded bg-muted" />
        <div className="mt-6 h-48 w-full animate-pulse rounded-[10px] bg-muted" />
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-[1320px] px-3 py-8 sm:px-6 sm:py-12">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
            আপনার অর্ডার ব্যাগ
          </h1>
          <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
            মোট {toBanglaDigits(totalItems)}টি আইটেম নির্বাচিত আছে
          </p>
        </div>

        <Link
          href="/products/all"
          className="inline-flex h-9 items-center gap-1.5 rounded-[8px] px-2.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground sm:text-sm"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>আরও পণ্য যোগ করুন</span>
        </Link>
      </div>

      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-[10px] border border-border bg-muted/30 px-4 py-14 text-center">
          <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full border border-border bg-background">
            <ShoppingBag
              className="h-6 w-6 text-muted-foreground"
              aria-hidden="true"
            />
          </div>
          <h2 className="text-lg font-bold text-foreground">
            আপনার ব্যাগে এখনো কোনো পণ্য নেই
          </h2>
          <p className="mt-1 max-w-md text-xs text-muted-foreground sm:text-sm">
            আমাদের খাঁটি খেজুরের গুড়, ঘরোয়া আচার ও কুমড়োবড়ি দেখে পছন্দের পণ্যটি
            যোগ করুন।
          </p>
          <Button
            nativeButton={false}
            render={<Link href="/products/all" />}
            size="lg"
            className="mt-5 h-10 rounded-[8px] px-5 text-sm"
          >
            সকল পণ্য দেখুন
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-8">
          {/* Left: Cart Items List */}
          <div className="space-y-3 lg:col-span-8">
            {items.map((item) => (
              <div
                key={item.productId}
                className="flex gap-3 rounded-[10px] border border-border bg-card p-3 sm:gap-4 sm:p-4"
              >
                <Link
                  href={`/products/${item.slug}`}
                  className="relative h-20 w-20 shrink-0 overflow-hidden rounded-[8px] border border-border bg-muted sm:h-24 sm:w-24"
                >
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </Link>

                <div className="flex min-w-0 flex-1 flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <Link
                        href={`/products/${item.slug}`}
                        className="line-clamp-2 text-base font-semibold text-foreground hover:underline sm:text-lg"
                      >
                        {item.name}
                      </Link>
                      <p className="mt-0.5 text-xs text-muted-foreground tabular-nums sm:text-sm">
                        দর: {formatBDT(item.price)} / {item.unit}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeItem(item.productId)}
                      aria-label={`${item.name} মুছে ফেলুন`}
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] text-muted-foreground transition-colors hover:bg-muted hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-2.5">
                    <div className="inline-flex items-center gap-2 rounded-[8px] border border-border bg-background p-1">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.productId, item.quantity - 1)
                        }
                        aria-label="পরিমাণ কমান"
                        className="flex h-7 w-7 items-center justify-center rounded text-foreground hover:bg-muted"
                      >
                        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>

                      <span className="min-w-7 text-center text-sm font-bold tabular-nums">
                        {toBanglaDigits(item.quantity)}
                      </span>

                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.productId, item.quantity + 1)
                        }
                        aria-label="পরিমাণ বাড়ান"
                        className="flex h-7 w-7 items-center justify-center rounded text-foreground hover:bg-muted"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    <p className="text-base font-bold text-foreground tabular-nums">
                      {formatBDT(item.price * item.quantity)}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            <div className="flex justify-end pt-1">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={clearCart}
                className="text-xs text-muted-foreground hover:text-destructive"
              >
                সম্পূর্ণ ব্যাগ খালি করুন
              </Button>
            </div>
          </div>

          {/* Right: Order Summary Card */}
          <aside className="space-y-4 rounded-[10px] border border-border bg-muted/30 p-4 sm:p-5 lg:sticky lg:top-20 lg:col-span-4">
            <h2 className="text-base font-bold text-foreground sm:text-lg">
              অর্ডার হিসাব
            </h2>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">
                  পণ্যের মূল্য ({toBanglaDigits(totalItems)}টি)
                </span>
                <span className="font-medium text-foreground tabular-nums">
                  {formatBDT(subtotal)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">ডেলিভারি চার্জ</span>
                <span className="text-xs text-muted-foreground">
                  চেকআউটে যুক্ত হবে
                </span>
              </div>
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-foreground">
                সর্বমোট (ডেলিভারি ছাড়া)
              </span>
              <span className="text-xl font-bold text-foreground tabular-nums">
                {formatBDT(subtotal)}
              </span>
            </div>

            <Button
              nativeButton={false}
              render={<Link href="/checkout" />}
              size="lg"
              className="h-11 w-full rounded-[8px] text-sm font-medium"
            >
              <span>চেকআউটে এগিয়ে যান</span>
              <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
            </Button>
          </aside>
        </div>
      )}
    </main>
  );
}
