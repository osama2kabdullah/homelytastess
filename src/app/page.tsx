import { SectionHeading } from "@/components/shared/section-heading";
import { StorefrontHero } from "@/components/storefront/storefront-hero";
import { ProductGrid } from "@/components/storefront/product-grid";
import { AuthenticProofSection } from "@/components/storefront/authentic-proof-section";
import { GurVideos } from "@/components/storefront/gur-videos";
import { ReviewScreenshotsSection } from "@/components/storefront/review-screenshots-section";
import { GUR_PRODUCTS, HOMEMADE_PRODUCTS } from "@/data/products";
import Link from "next/link";
import { Button } from "@/components/ui/button";


export default function HomePage() {
  const homeMadeProducts = HOMEMADE_PRODUCTS.filter((product) => product.status !== "archived");

  const gurProducts = GUR_PRODUCTS.filter(
    (product) => product.status !== "archived"
  );
  return (
    <main className="min-h-screen bg-background text-foreground">
      <StorefrontHero />

        <section id="winter-gur" className="mx-auto max-w-[1320px] px-3 py-10 sm:px-6 sm:py-12 md:py-16">
          <SectionHeading
          title="শুধুমাত্র খেজুরের রস দিয়ে তৈরী করছি ৬ রকম গুড়"
        />
        <GurVideos />
        <ProductGrid products={gurProducts} />
      </section>

      <section
        id="all-products"
        className="mx-auto max-w-[1320px] border-t border-border px-4 py-12 sm:px-6 md:py-16"
      >
        <SectionHeading
          title="হোমমেড পন্যসমূহ"
        />
        <ProductGrid products={homeMadeProducts} />
        <div className="mt-8 flex justify-center">
        <Button>
          <Link href="/products/all">সব প্রডাক্ট দেখুন</Link>
        </Button>
        </div>
      </section>

      <ReviewScreenshotsSection />

      <AuthenticProofSection />
    </main>
  );
}
