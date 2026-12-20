"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, ShoppingBag } from "lucide-react";
import { Product } from "@/types/storefront";
import { useCart } from "@/context/cart-context";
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
      <div className="flex flex-1 flex-col">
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
          </div>

          <CardContent className="flex flex-1 flex-col gap-2 p-2.5 pb-0 sm:p-4 sm:pb-0">
            <h3 className="line-clamp-2 text-[15px] font-semibold leading-[1.35] text-foreground group-hover:underline sm:text-[17px]">
              {product.name}
            </h3>
          </CardContent>
        </Link>

        <CardContent className="p-2.5 pt-0 sm:p-4 sm:pt-0">
          <CardFooter className="mt-auto flex-col items-stretch gap-2 border-t px-0 pt-2.5 sm:gap-3">
            <ProductPrice
              price={product.price}
              originalPrice={product.originalPrice}
              unit={product.unit}
            />

            <div className="flex items-center gap-2">
              <Button
                type="button"
                disabled={!product.inStock}
                onClick={handleQuickAdd}
                className="h-8 flex-1 items-center gap-1.5 rounded-[8px] px-2.5 text-[11.5px] font-medium sm:px-3 sm:text-md"
              >
                {justAdded ? (
                  <>
                    <Check
                      className="h-3.5 w-3.5 shrink-0 text-success"
                      aria-hidden="true"
                    />
                    <span className="truncate">যোগ হয়েছে</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag
                      className="h-3.5 w-3.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span className="truncate">
                      {product.inStock ? "Add to bag" : "Stock out"}
                    </span>
                  </>
                )}
              </Button>

              <Link
                href={productUrl}
                aria-label={`${product.name} বিস্তারিত দেখুন`}
                title="বিস্তারিত দেখুন"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] border border-input bg-background text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </CardFooter>
        </CardContent>
      </div>
    </Card>
  );
}