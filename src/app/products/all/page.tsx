import type { Metadata } from "next";
import { SectionHeading } from "@/components/shared/section-heading";
import { ProductsCatalogClient } from "@/components/storefront/products-catalog-client";

export const metadata: Metadata = {
  title: "সকল পণ্য | ঘরোয়া স্বাদ",
  description:
    "রাজশাহীর খাঁটি খেজুরের গুড়, ঘরোয়া আচার, আমসত্ত্ব, কুমড়োবড়ি ও নুডুলস দেখুন এবং অর্ডার করুন।",
};

export default function ProductsPage() {
  return (
    <main className="mx-auto max-w-[1320px] px-3 py-10 sm:px-6 sm:py-12 md:py-16">
      <SectionHeading
        title="আমাদের সকল পণ্য"
      />
      <ProductsCatalogClient />
    </main>
  );
}
