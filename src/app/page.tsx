import { Suspense } from "react";
import Link from "next/link";
import { SectionHeading } from "@/components/shared/section-heading";
import { StorefrontHero } from "@/components/storefront/storefront-hero";
import { ProductGrid } from "@/components/storefront/product-grid";
import { AuthenticProofSection } from "@/components/storefront/authentic-proof-section";
import { GurVideos } from "@/components/storefront/gur-videos";
import { ReviewScreenshotsSection } from "@/components/storefront/review-screenshots-section";
import { getGurProducts, getHomemadeProducts } from "@/lib/storefront-data";
import { Button } from "@/components/ui/button";

function ProductsSectionSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
      {Array.from({ length: 4 }).map((_, idx) => (
        <div
          key={idx}
          className="aspect-[4/5] w-full animate-pulse rounded-lg border border-border bg-muted"
        />
      ))}
    </div>
  );
}

async function StorefrontCatalogSections() {
  const [gurProducts, homeMadeProducts] = await Promise.all([
    getGurProducts(),
    getHomemadeProducts(),
  ]);

  return (
    <>
      <section
        id="winter-gur"
        className="mx-auto max-w-[1320px] px-3 py-10 sm:px-6 sm:py-12 md:py-16"
      >
        <SectionHeading title="শুধুমাত্র খেজুরের রস দিয়ে তৈরী করছি ৬ রকম গুড়" />
        {/* <GurVideos /> */}
        <ProductGrid products={gurProducts} />
      </section>

      <section
        id="all-products"
        className="mx-auto max-w-[1320px] border-t border-border px-4 py-12 sm:px-6 md:py-16"
      >
        <SectionHeading title="হোমমেড পন্যসমূহ" />
        <ProductGrid products={homeMadeProducts} />
        <div className="mt-8 flex justify-center">
          <Button
            nativeButton={false}
            render={<Link href="/products/all" />}
          >
            সব প্রডাক্ট দেখুন
          </Button>
        </div>
      </section>
    </>
  );
}

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <StorefrontHero />

      <Suspense
        fallback={
          <section className="mx-auto max-w-[1320px] px-3 py-10 sm:px-6 sm:py-12 md:py-16">
            <ProductsSectionSkeleton />
          </section>
        }
      >
        <StorefrontCatalogSections />
      </Suspense>

      <ReviewScreenshotsSection />

      {/* <AuthenticProofSection /> */}
    </main>
  );
}
