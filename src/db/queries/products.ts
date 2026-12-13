import { asc, eq } from "drizzle-orm";
import { db } from "@/db";
import {
  products,
  productGalleryImages,
  productFacebookVideos,
  productReviewScreenshots,
} from "@/db/schema";
import type { Product, ProductCategory } from "@/types/storefront";

export async function getAllActiveProducts(): Promise<Product[]> {
  const [allProducts, galleryRows, videoRows, reviewRows] = await Promise.all([
    db
      .select()
      .from(products)
      .where(eq(products.status, "active"))
      .orderBy(asc(products.createdAt)),
    db.select().from(productGalleryImages).orderBy(asc(productGalleryImages.sortOrder)),
    db.select().from(productFacebookVideos).orderBy(asc(productFacebookVideos.sortOrder)),
    db.select().from(productReviewScreenshots).orderBy(asc(productReviewScreenshots.sortOrder)),
  ]);

  const galleryMap = new Map<string, string[]>();
  for (const row of galleryRows) {
    const list = galleryMap.get(row.productId) ?? [];
    list.push(row.imageUrl);
    galleryMap.set(row.productId, list);
  }

  const videoMap = new Map<string, { id: string; thumbnail: string; facebookUrl: string }[]>();
  for (const row of videoRows) {
    const list = videoMap.get(row.productId) ?? [];
    list.push({
      id: row.id,
      thumbnail: row.thumbnailUrl,
      facebookUrl: row.facebookUrl,
    });
    videoMap.set(row.productId, list);
  }

  const reviewMap = new Map<string, string[]>();
  for (const row of reviewRows) {
    const list = reviewMap.get(row.productId) ?? [];
    list.push(row.imageUrl);
    reviewMap.set(row.productId, list);
  }

  return allProducts.map((p) => ({
    id: p.id,
    slug: p.slug,
    name: p.name,
    price: p.price,
    originalPrice: p.originalPrice ?? undefined,
    status: p.status,
    unit: p.unit,
    image: p.image,
    gallery: galleryMap.get(p.id) ?? [],
    facebookVideos: videoMap.get(p.id) ?? [],
    reviews: reviewMap.get(p.id) ?? [],
    shortNote: p.shortNote ?? undefined,
    inStock: p.inStock,
    category: p.category,
    badge: p.badge ?? undefined,
  }));
}

export async function getProductsByCategoryFromDb(
  category: "all" | ProductCategory
): Promise<Product[]> {
  const items = await getAllActiveProducts();
  if (category === "all") return items;
  return items.filter((item) => item.category === category);
}

export async function getProductBySlugFromDb(
  slug: string
): Promise<Product | null> {
  const items = await getAllActiveProducts();
  return items.find((item) => item.slug === slug) ?? null;
}