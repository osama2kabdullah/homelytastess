"use client";

import { Star } from "lucide-react";
import { formatBDT, toBanglaDigits } from "@/lib/format";
import { cn } from "@/lib/utils";

interface ProductPriceProps {
  price: number;
  originalPrice?: number;
  unit: string;
  reviewCount?: number;
  onReviewClick?: () => void;
  className?: string;
}

export function ProductPrice({
  price,
  originalPrice,
  unit,
  reviewCount,
  onReviewClick,
  className,
}: ProductPriceProps) {
  const handleScrollToReviews = () => {
    if (onReviewClick) {
      onReviewClick();
      return;
    }
    const el = document.getElementById("product-reviews");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-between gap-2 tabular-nums",
        className
      )}
    >
      <div className="flex flex-wrap items-baseline gap-1.5">
        <span className="text-[17px] font-bold text-foreground md:text-lg">
          {formatBDT(price)}
        </span>
        <span className="text-md font-medium text-muted-foreground">
          / {unit}
        </span>

        {originalPrice && originalPrice > price && (
          <span className="ml-1 text-md text-muted-foreground line-through">
            {formatBDT(originalPrice)}
          </span>
        )}
      </div>

      {/* {reviewCount && reviewCount > 0 && (
        <button
          type="button"
          onClick={handleScrollToReviews}
          aria-label={`${toBanglaDigits(reviewCount)}টি রিভিউ দেখুন`}
          className="inline-flex items-center gap-1 rounded-[6px] px-1.5 py-0.5 text-md font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span className="flex items-center gap-0.5 text-amber-500">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className="h-3.5 w-3.5 fill-current"
                aria-hidden="true"
              />
            ))}
          </span>
          <span className="ml-0.5">({toBanglaDigits(reviewCount)})</span>
        </button>
      )} */}
    </div>
  );
}