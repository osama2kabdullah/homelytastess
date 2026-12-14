import { Suspense } from "react";
import type { Metadata } from "next";
import { SectionHeading } from "@/components/shared/section-heading";
import { ProductsCatalogClient } from "@/components/storefront/products-catalog-client";
import { getAllStorefrontProducts } from "@/lib/storefront-data";

export const metadata: Metadata = {
  title: "All products | ঘরোয়া স্বাদ",
  description:
    "খেজুরের গুড়, আচার, আমসত্ত্ব, নুডুলস ও কুমড়োবড়িসহ ঘরোয়া স্বাদের সকল পণ্য।",
};

async function AllProductsCatalogSection() {
  const allProducts = await getAllStorefrontProducts();
  return <ProductsCatalogClient initialCategory="all" products={allProducts} />;
}

export default function AllProductsPage() {
  return (
    <main className="mx-auto min-h-screen max-w-[1320px] bg-background px-3 py-8 text-foreground sm:px-6 sm:py-10 md:py-12">
      <SectionHeading title="All Products" />
      <Suspense
        fallback={
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, idx) => (
              <div
                key={idx}
                className="aspect-[4/5] w-full animate-pulse rounded-lg border border-border bg-muted"
              />
            ))}
          </div>
        }
      >
        <AllProductsCatalogSection />
      </Suspense>
    </main>
  );
}
