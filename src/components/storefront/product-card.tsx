"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, ShoppingBag } from "lucide-react";
import { Product } from "@/types/storefront";
import { useCart } from "@/context/cart-context";
import { ProductBadge } from "./product-badge";
import { ProductPrice } from "./product-price";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const badgeToRender = !product.inStock ? "out-of-stock" : null;
  const productUrl = `/products/${product.slug}`;

  const handleQuickAdd = () => {
    if (!product.inStock) return;
    addItem(product, 1, true);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1500);
  };

  return (
    <Card
      size="sm"
      className="group relative h-full rounded-lg py-0 transition-colors hover:border-neutral-400"
    >
      {/* Link covers the whole card except the standalone Add to Cart button */}
      <Link
        href={productUrl}
        aria-label={`${product.name} বিস্তারিত দেখুন`}
        className="flex flex-1 flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <div className="relative aspect-square w-full overflow-hidden rounded-t-lg bg-muted">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform duration-150 group-hover:scale-[1.02]"
          />

          {badgeToRender && (
            <div className="absolute left-2 top-2 sm:left-3 sm:top-3">
              <ProductBadge type={badgeToRender} />
            </div>
          )}
        </div>

        <CardContent className="flex flex-1 flex-col gap-2 p-2.5 sm:p-4">
          <h3 className="line-clamp-2 text-[15px] font-semibold leading-[1.35] text-foreground group-hover:underline sm:text-[17px]">
            {product.name}
          </h3>

          <CardFooter className="mt-auto flex-col items-stretch gap-2 border-t px-0 pt-2.5 sm:gap-3">
            <ProductPrice
              price={product.price}
              originalPrice={product.originalPrice}
              unit={product.unit}
            />

            {/* Leave room on the right for the standalone Add to Cart button */}
            <div className={product.inStock ? "pr-10" : ""}>
              <span className="inline-flex h-8 w-full items-center justify-center gap-1.5 rounded-[8px] bg-primary px-2.5 text-[11.5px] font-medium whitespace-nowrap text-primary-foreground transition-colors group-hover:bg-neutral-800 sm:px-3 sm:text-xs">
                <span className="truncate">বিস্তারিত</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </span>
            </div>
          </CardFooter>
        </CardContent>
      </Link>

      {/* Standalone Add to Cart button (only control outside the link) */}
      {product.inStock && (
        <Button
          type="button"
          variant="outline"
          size="icon-sm"
          onClick={handleQuickAdd}
          aria-label={`${product.name} ব্যাগে যোগ করুন`}
          title="ব্যাগে যোগ করুন"
          className="absolute bottom-2.5 right-2.5 z-10 shrink-0 sm:bottom-4 sm:right-4"
        >
          {justAdded ? (
            <Check className="h-3.5 w-3.5 text-success" aria-hidden="true" />
          ) : (
            <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </Button>
      )}
    </Card>
  );
}
