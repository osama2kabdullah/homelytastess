import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ALL_PRODUCTS, GUR_PRODUCTS } from "@/data/products";
import { Product } from "@/types/storefront";
import { SectionHeading } from "@/components/shared/section-heading";
import { ProductGrid } from "@/components/storefront/product-grid";
import { SingleProductClient } from "@/components/storefront/single-product-client";

interface ProductSlugPageProps {
  params: Promise<{ slug: string }>;
}

function getRelatedItems(current: Product, limit = 4): Product[] {
  const sameCategory = ALL_PRODUCTS.filter(
    (item) => item.id !== current.id && item.category === current.category
  );

  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit);
  }

  const fallback = ALL_PRODUCTS.filter(
    (item) => item.id !== current.id && item.category !== current.category
  );

  return [...sameCategory, ...fallback].slice(0, limit);
}

export async function generateStaticParams() {
  return ALL_PRODUCTS.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: ProductSlugPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = ALL_PRODUCTS.find((item) => item.slug === slug);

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

export default async function ProductSlugPage({
  params,
}: ProductSlugPageProps) {
  const { slug } = await params;
  const product = ALL_PRODUCTS.find((item) => item.slug === slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedItems(product, 5);

  return (
    <main className="bg-background text-foreground">
      <SingleProductClient product={product} />

      {/* Related Products Below */}
      <section className="mx-auto max-w-[1320px] border-t border-border px-3 py-10 sm:px-6 sm:py-12 md:py-16">
        <SectionHeading title="আরও কিছু পণ্য দেখতে পারেন" />
        <ProductGrid products={relatedProducts} />
      </section>
    </main>
  );
}
