import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { asc, eq } from "drizzle-orm";
import { ArrowLeft } from "lucide-react";
import { db } from "@/db";
import { Suspense } from "react";
import {
  products,
  productGalleryImages,
  productFacebookVideos,
  productReviewScreenshots,
} from "@/db/schema";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { ProductForm } from "@/components/admin/product-form";

interface EditProductPageProps {
  params: Promise<{ id: string }>;
}

export default function EditProductPage({ params }: EditProductPageProps) {
  return (
    <Suspense fallback={<div className="p-6 text-sm text-muted-foreground">লোড হচ্ছে…</div>}>
      <EditProductContent params={params} />
    </Suspense>
  );
}

async function EditProductContent({ params }: EditProductPageProps) {
  if (!(await isAdminAuthenticated())) {
    redirect("/admin/login");
  }

  const { id } = await params;

  const [[product], galleryRows, videoRows, reviewRows] = await Promise.all([
    db.select().from(products).where(eq(products.id, id)),
    db
      .select()
      .from(productGalleryImages)
      .where(eq(productGalleryImages.productId, id))
      .orderBy(asc(productGalleryImages.sortOrder)),
    db
      .select()
      .from(productFacebookVideos)
      .where(eq(productFacebookVideos.productId, id))
      .orderBy(asc(productFacebookVideos.sortOrder)),
    db
      .select()
      .from(productReviewScreenshots)
      .where(eq(productReviewScreenshots.productId, id))
      .orderBy(asc(productReviewScreenshots.sortOrder)),
  ]);

  if (!product) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-[950px] space-y-5">
      <div>
        <Link
          href="/admin"
          className="inline-flex h-10 items-center gap-1.5 rounded-[8px] px-2 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>পণ্য তালিকায় ফিরুন</span>
        </Link>
      </div>

      <h1 className="text-xl font-bold sm:text-2xl">{product.name} — এডিট</h1>
      <ProductForm
        mode="edit"
        initialData={{
          ...product,
          gallery: galleryRows.map((g) => g.imageUrl),
          facebookVideos: videoRows.map((v) => ({
            facebookUrl: v.facebookUrl,
            thumbnail: v.thumbnailUrl,
          })),
          reviews: reviewRows.map((r) => r.imageUrl),
        }}
      />
    </div>
  );
}