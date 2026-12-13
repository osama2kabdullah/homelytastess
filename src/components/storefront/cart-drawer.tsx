"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { useCart } from "@/context/cart-context";
import { formatBDT, toBanglaDigits } from "@/lib/format";
import { Button } from "@/components/ui/button";

export function CartDrawer() {
  const {
    items,
    totalItems,
    subtotal,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
  } = useCart();

  // Lock body scroll & close on Escape when open
  useEffect(() => {
    if (!isDrawerOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDrawer();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="আপনার অর্ডার ব্যাগ"
    >
      {/* Backdrop */}
      <div
        onClick={closeDrawer}
        className="fixed inset-0 bg-black/45 backdrop-blur-[1px] transition-opacity"
      />

      {/* Drawer Panel */}
      <div className="relative z-10 flex h-full w-full max-w-[400px] flex-col border-l border-border bg-background shadow-2xl">
        {/* Header */}
        <div className="flex h-14 items-center justify-between border-b border-border px-4 sm:h-16">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-4 w-4 text-foreground" aria-hidden="true" />
            <h2 className="text-base font-bold text-foreground">
              ব্যাগ ({toBanglaDigits(totalItems)})
            </h2>
          </div>

          <button
            type="button"
            onClick={closeDrawer}
            aria-label="ব্যাগ বন্ধ করুন"
            className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] border border-border bg-background text-foreground transition-colors hover:bg-muted"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Item List */}
        <div className="flex-1 overflow-y-auto px-4 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center space-y-4 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-border bg-muted/50">
                <ShoppingBag
                  className="h-6 w-6 text-muted-foreground"
                  aria-hidden="true"
                />
              </div>
              <div className="space-y-1">
                <p className="text-base font-semibold text-foreground">
                  আপনার ব্যাগ এখন খালি
                </p>
              </div>
              <Button
                nativeButton={false}
                render={<Link href="/products/all" onClick={closeDrawer} />}
                size="sm"
                className="h-9 rounded-[8px] px-4"
              >
                পণ্য দেখুন
              </Button>
            </div>
          ) : (
            <ul className="space-y-3">
              {items.map((item) => (
                <li
                  key={item.productId}
                  className="flex gap-3 rounded-[10px] border border-border bg-card p-2.5"
                >
                  <Link
                    href={`/products/${item.slug}`}
                    onClick={closeDrawer}
                    className="relative h-16 w-16 shrink-0 overflow-hidden rounded-[8px] border border-border bg-muted"
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </Link>

                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={`/products/${item.slug}`}
                        onClick={closeDrawer}
                        className="line-clamp-1 text-sm font-semibold text-foreground hover:underline"
                      >
                        {item.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeItem(item.productId)}
                        aria-label={`${item.name} বাদ দিন`}
                        className="shrink-0 rounded p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-destructive"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    <p className="text-xs text-muted-foreground tabular-nums">
                      {formatBDT(item.price)} / {item.unit}
                    </p>

                    <div className="mt-1.5 flex items-center justify-between">
                      <div className="inline-flex items-center gap-1.5 rounded-[8px] border border-border bg-background p-0.5">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.productId, item.quantity - 1)
                          }
                          aria-label="পরিমাণ কমান"
                          className="flex h-6 w-6 items-center justify-center rounded text-foreground hover:bg-muted"
                        >
                          <Minus className="h-3 w-3" aria-hidden="true" />
                        </button>
                        <span className="min-w-6 text-center text-xs font-bold tabular-nums">
                          {toBanglaDigits(item.quantity)}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.productId, item.quantity + 1)
                          }
                          aria-label="পরিমাণ বাড়ান"
                          className="flex h-6 w-6 items-center justify-center rounded text-foreground hover:bg-muted"
                        >
                          <Plus className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </div>

                      <span className="text-sm font-bold text-foreground tabular-nums">
                        {formatBDT(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer Actions */}
        {items.length > 0 && (
          <div className="space-y-3 border-t border-border bg-muted/30 p-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">পণ্যের মোট মূল্য:</span>
              <span className="text-lg font-bold text-foreground tabular-nums">
                {formatBDT(subtotal)}
              </span>
            </div>
            <p className="text-[11px] text-muted-foreground">
              ডেলিভারি চার্জ পরবর্তী ধাপে এলাকা অনুযায়ী যুক্ত হবে।
            </p>

            <div className="space-y-2">
              <Button
                nativeButton={false}
                render={<Link href="/checkout" onClick={closeDrawer} />}
                size="lg"
                className="h-11 w-full rounded-[8px] text-sm font-medium"
              >
                <span>অর্ডার সম্পন্ন করুন</span>
                <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
              </Button>

              <Button
                nativeButton={false}
                render={<Link href="/cart" onClick={closeDrawer} />}
                variant="outline"
                size="sm"
                className="h-9 w-full rounded-[8px] text-xs font-medium"
              >
                সম্পূর্ণ ব্যাগ দেখুন
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
