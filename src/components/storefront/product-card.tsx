import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Product } from "@/types/storefront";
import { ProductBadge } from "./product-badge";
import { ProductPrice } from "./product-price";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const badgeToRender = !product.inStock ? "out-of-stock" : null;

  return (
    <Card
      size="sm"
      className="group h-full rounded-lg py-0 transition-colors hover:border-neutral-400"
    >
      <Link
        href={`/products/${product.slug}`}
        className="relative aspect-square w-full overflow-hidden rounded-t-lg bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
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
      </Link>

      <CardContent className="flex-1 gap-2 p-2.5 sm:p-4">
        <Link
          href={`/products/${product.slug}`}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <h3 className="line-clamp-2 text-[15px] font-semibold leading-[1.35] text-foreground group-hover:underline sm:text-[17px]">
            {product.name}
          </h3>
        </Link>

        <CardFooter className="mt-auto flex-col items-stretch gap-2 border-t px-0 pt-2.5 sm:gap-3">
          <ProductPrice
            price={product.price}
            originalPrice={product.originalPrice}
            unit={product.unit}
          />

          <Button
            nativeButton={false}
            render={<Link href={`/products/${product.slug}`} />}
            size="sm"
            className="w-full"
          >
            <span>
              {product.inStock ? "বিস্তারিত ও অর্ডার" : "বিস্তারিত দেখুন"}
            </span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Button>
        </CardFooter>
      </CardContent>
    </Card>
  );
}
