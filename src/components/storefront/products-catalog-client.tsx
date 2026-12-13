"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Product, ProductCategory } from "@/types/storefront";
import { CATEGORY_FILTERS, getProductsByCategory } from "@/data/products";
import { toBanglaDigits } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { ProductGrid } from "./product-grid";

const ITEMS_PER_PAGE = 10;
const VALID_CATEGORIES = new Set<string>(
  CATEGORY_FILTERS.map((c) => c.value)
);

function parseCategory(value: string | null | undefined): "all" | ProductCategory {
  if (value && VALID_CATEGORIES.has(value)) {
    return value as "all" | ProductCategory;
  }
  return "all";
}

interface ProductsCatalogClientProps {
  initialCategory?: "all" | ProductCategory;
  products?: Product[];
}

export function ProductsCatalogClient({
  initialCategory = "all",
  products,
}: ProductsCatalogClientProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const urlCategory = searchParams.get("category");
  const resolvedInitialCategory = urlCategory
    ? parseCategory(urlCategory)
    : parseCategory(initialCategory);

  const [selectedCategory, setSelectedCategory] = useState<
    "all" | ProductCategory
  >(resolvedInitialCategory);
  const [currentPage, setCurrentPage] = useState<number>(1);

  useEffect(() => {
    const nextCategory = urlCategory
      ? parseCategory(urlCategory)
      : parseCategory(initialCategory);
    setSelectedCategory(nextCategory);
    setCurrentPage(1);
  }, [urlCategory, initialCategory]);

  const filteredProducts = useMemo(() => {
    if (products) {
      return selectedCategory === "all"
        ? products
        : products.filter((p) => p.category === selectedCategory);
    }
    return getProductsByCategory(selectedCategory);
  }, [products, selectedCategory]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / ITEMS_PER_PAGE)
  );
  const safePage = Math.min(currentPage, totalPages);

  const paginatedProducts = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredProducts.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredProducts, safePage]);

  const handleSelectCategory = (category: "all" | ProductCategory) => {
    setSelectedCategory(category);
    setCurrentPage(1);

    // If on /products/[category] route, navigate to that route; otherwise update ?category= query
    if (pathname?.startsWith("/products/") && pathname !== "/products/all") {
      router.push(category === "all" ? "/products/all" : `/products/${category}`);
      return;
    }

    const params = new URLSearchParams(searchParams.toString());
    if (category === "all") {
      params.delete("category");
    } else {
      params.set("category", category);
    }
    const queryString = params.toString();
    router.replace(queryString ? `${pathname}?${queryString}` : pathname, {
      scroll: false,
    });
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Category Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="ক্যাটাগরি ফিল্টার"
          className="flex flex-wrap gap-2"
        >
          {CATEGORY_FILTERS.map((cat) => {
            const isActive = selectedCategory === cat.value;
            return (
              <Button
                key={cat.value}
                type="button"
                role="tab"
                aria-selected={isActive}
                variant={isActive ? "default" : "outline"}
                size="sm"
                onClick={() => handleSelectCategory(cat.value)}
                className="h-9 rounded-[8px] px-3.5 text-xs font-medium sm:text-sm"
              >
                {cat.label}
              </Button>
            );
          })}
        </div>

        <p className="text-xs text-muted-foreground tabular-nums sm:text-sm">
          মোট {toBanglaDigits(filteredProducts.length)}টি পণ্য
        </p>
      </div>

      {/* Product Grid */}
      {paginatedProducts.length > 0 ? (
        <ProductGrid products={paginatedProducts} />
      ) : (
        <div className="rounded-lg border border-border bg-muted/40 p-8 text-center text-sm text-muted-foreground">
          এই ক্যাটাগরিতে বর্তমানে কোনো পণ্য নেই।
        </div>
      )}

      {/* Pagination Controls */}
      {filteredProducts.length > ITEMS_PER_PAGE && (
        <nav
          aria-label="পেজিনেশন"
          className="flex flex-wrap items-center justify-center gap-2 pt-2"
        >
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={safePage <= 1}
            onClick={() => handlePageChange(safePage - 1)}
            className="h-9 rounded-[8px] px-3 text-xs sm:text-sm"
          >
            <ChevronLeft className="mr-1 h-4 w-4" aria-hidden="true" />
            <span>আগে</span>
          </Button>

          <div className="flex items-center gap-1.5">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
              const isCurrent = page === safePage;
              return (
                <Button
                  key={page}
                  type="button"
                  variant={isCurrent ? "default" : "outline"}
                  size="sm"
                  aria-current={isCurrent ? "page" : undefined}
                  onClick={() => handlePageChange(page)}
                  className="h-9 min-w-9 rounded-[8px] px-2.5 text-xs font-medium tabular-nums sm:text-sm"
                >
                  {toBanglaDigits(page)}
                </Button>
              );
            })}
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={safePage >= totalPages}
            onClick={() => handlePageChange(safePage + 1)}
            className="h-9 rounded-[8px] px-3 text-xs sm:text-sm"
          >
            <span>পরের</span>
            <ChevronRight className="ml-1 h-4 w-4" aria-hidden="true" />
          </Button>
        </nav>
      )}
    </div>
  );
}