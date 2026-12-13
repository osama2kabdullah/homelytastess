"use cache";

import { asc, eq } from "drizzle-orm";
import { cacheTag } from "next/cache";
import { db } from "@/db";
import {
  products,
  productGalleryImages,
  productFacebookVideos,
  productReviewScreenshots,
} from "@/db/schema";
import type {
  Product,
  ProductBadgeType,
  ProductCategory,
  ProductVideoItem,
} from "@/types/storefront";

export interface StorefrontProduct extends Product {
  gallery: string[];
  facebookVideos: ProductVideoItem[];
  reviews: string[];
}

export const STOREFRONT_PRODUCTS_TAG = "storefront-products";

export async function getAllStorefrontProducts(): Promise<StorefrontProduct[]> {
  cacheTag(STOREFRONT_PRODUCTS_TAG);

  const [rows, galleryRows, fbVideoRows, reviewRows] = await Promise.all([
    db.select().from(products).orderBy(asc(products.id)),
    db
      .select()
      .from(productGalleryImages)
      .orderBy(asc(productGalleryImages.sortOrder)),
    db
      .select()
      .from(productFacebookVideos)
      .orderBy(asc(productFacebookVideos.sortOrder)),
    db
      .select()
      .from(productReviewScreenshots)
      .orderBy(asc(productReviewScreenshots.sortOrder)),
  ]);

  const galleryByProduct = new Map<string, string[]>();
  for (const g of galleryRows) {
    const list = galleryByProduct.get(g.productId) ?? [];
    list.push(g.imageUrl);
    galleryByProduct.set(g.productId, list);
  }

  const fbByProduct = new Map<string, ProductVideoItem[]>();
  for (const v of fbVideoRows) {
    const fbList = fbByProduct.get(v.productId) ?? [];
    fbList.push({
      id: v.id,
      facebookUrl: v.facebookUrl,
      thumbnail: v.thumbnailUrl,
    });
    fbByProduct.set(v.productId, fbList);
  }

  const reviewsByProduct = new Map<string, string[]>();
  for (const r of reviewRows) {
    const list = reviewsByProduct.get(r.productId) ?? [];
    list.push(r.imageUrl);
    reviewsByProduct.set(r.productId, list);
  }

  return rows
    .filter((row) => row.status !== "archived")
    .map((row) => {
      const extraGallery = galleryByProduct.get(row.id) ?? [];
      const mergedGallery = Array.from(
        new Set([row.image, ...extraGallery].filter(Boolean))
      );

      return {
        id: row.id,
        slug: row.slug,
        name: row.name,
        price: row.price,
        originalPrice: row.originalPrice ?? undefined,
        status: row.status === "archived" ? "archived" : "active",
        unit: row.unit,
        image: row.image,
        gallery: mergedGallery,
        facebookVideos: fbByProduct.get(row.id) ?? [],
        reviews: reviewsByProduct.get(row.id) ?? [],
        inStock: row.inStock,
        category: row.category as ProductCategory,
        shortNote: row.shortNote ?? undefined,
        badge: (row.badge as ProductBadgeType | null) ?? undefined,
      };
    });
}

export async function getGurProducts(): Promise<StorefrontProduct[]> {
  cacheTag(STOREFRONT_PRODUCTS_TAG);
  const all = await getAllStorefrontProducts();
  return all.filter((item) => item.category === "gur");
}

export async function getHomemadeProducts(): Promise<StorefrontProduct[]> {
  cacheTag(STOREFRONT_PRODUCTS_TAG);
  const all = await getAllStorefrontProducts();
  return all.filter((item) => item.category !== "gur");
}

export async function getStorefrontProductsByCategory(
  category: "all" | ProductCategory
): Promise<StorefrontProduct[]> {
  cacheTag(STOREFRONT_PRODUCTS_TAG);
  const all = await getAllStorefrontProducts();
  if (category === "all") return all;
  return all.filter((item) => item.category === category);
}

export async function getStorefrontProductBySlug(
  slug: string
): Promise<StorefrontProduct | null> {
  cacheTag(STOREFRONT_PRODUCTS_TAG, `product-${slug}`);

  const [row] = await db
    .select()
    .from(products)
    .where(eq(products.slug, slug))
    .limit(1);

  if (!row || row.status === "archived") return null;

  const [galleryRows, fbVideoRows, reviewRows] = await Promise.all([
    db
      .select()
      .from(productGalleryImages)
      .where(eq(productGalleryImages.productId, row.id))
      .orderBy(asc(productGalleryImages.sortOrder)),
    db
      .select()
      .from(productFacebookVideos)
      .where(eq(productFacebookVideos.productId, row.id))
      .orderBy(asc(productFacebookVideos.sortOrder)),
    db
      .select()
      .from(productReviewScreenshots)
      .where(eq(productReviewScreenshots.productId, row.id))
      .orderBy(asc(productReviewScreenshots.sortOrder)),
  ]);

  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    price: row.price,
    originalPrice: row.originalPrice ?? undefined,
    status: row.status,
    unit: row.unit,
    image: row.image,
    gallery: Array.from(
      new Set([row.image, ...galleryRows.map((g) => g.imageUrl)].filter(Boolean))
    ),
    facebookVideos: fbVideoRows.map((v) => ({
      id: v.id,
      facebookUrl: v.facebookUrl,
      thumbnail: v.thumbnailUrl,
    })),
    reviews: reviewRows.map((r) => r.imageUrl),
    inStock: row.inStock,
    category: row.category as ProductCategory,
    shortNote: row.shortNote ?? undefined,
    badge: (row.badge as ProductBadgeType | null) ?? undefined,
  };
}
