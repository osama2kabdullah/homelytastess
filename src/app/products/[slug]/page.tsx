import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  getAllStorefrontProducts,
  getStorefrontProductBySlug,
  type StorefrontProduct,
} from "@/lib/storefront-data";
import { SectionHeading } from "@/components/shared/section-heading";
import { ProductGrid } from "@/components/storefront/product-grid";
import { SingleProductClient } from "@/components/storefront/single-product-client";

interface ProductSlugPageProps {
  params: Promise<{ slug: string }>;
}

function getRelatedItems(
  allProducts: StorefrontProduct[],
  current: StorefrontProduct,
  limit = 4
): StorefrontProduct[] {
  const sameCategory = allProducts.filter(
    (item) => item.id !== current.id && item.category === current.category
  );

  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit);
  }

  const fallback = allProducts.filter(
    (item) => item.id !== current.id && item.category !== current.category
  );

  return [...sameCategory, ...fallback].slice(0, limit);
}

export async function generateStaticParams() {
  const allProducts = await getAllStorefrontProducts();
  return allProducts.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: ProductSlugPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getStorefrontProductBySlug(slug);

  if (!product) {
    return { title: "পণ্য পাওয়া যায়নি | ঘরোয়া স্বাদ" };
  }

  return {
    title: `${product.name} | ঘরোয়া স্বাদ`,
    description:
      product.shortNote ??
      `${product.name} — রাজশাহী থেকে সরাসরি ঘরোয়া স্বাদের খাঁটি পণ্য।`,
  };
}

async function ProductDetailContent({
  paramsPromise,
}: {
  paramsPromise: Promise<{ slug: string }>;
}) {
  const { slug } = await paramsPromise;
  const [product, allProducts] = await Promise.all([
    getStorefrontProductBySlug(slug),
    getAllStorefrontProducts(),
  ]);

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedItems(allProducts, product, 5);

  return (
    <>
      <SingleProductClient product={product} />

      <section className="mx-auto max-w-[1320px] border-t border-border px-3 py-10 sm:px-6 sm:py-12 md:py-16">
        <SectionHeading title="আরও কিছু পণ্য দেখতে পারেন" />
        <ProductGrid products={relatedProducts} />
      </section>
    </>
  );
}

export default function ProductSlugPage({ params }: ProductSlugPageProps) {
  return (
    <main className="bg-background text-foreground">
      <Suspense
        fallback={
          <div className="mx-auto max-w-[1320px] px-3 py-8 sm:px-6 sm:py-10">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
              <div className="aspect-square w-full animate-pulse rounded-[10px] bg-muted lg:col-span-6" />
              <div className="h-80 w-full animate-pulse rounded-[10px] bg-muted lg:col-span-6" />
            </div>
          </div>
        }
      >
        <ProductDetailContent paramsPromise={params} />
      </Suspense>
    </main>
  );
}
