"use server";

import { orders } from "@/db/schema";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import {
  products,
  productGalleryImages,
  productFacebookVideos,
  productReviewScreenshots,
} from "@/db/schema";
import {
  ADMIN_COOKIE_NAME,
  createAdminSessionToken,
  isAdminAuthenticated,
} from "@/lib/admin-auth";
import type { ProductCategory } from "@/types/storefront";

export interface ActionState {
  error?: string;
  success?: string;
}

const VALID_CATEGORIES = new Set<ProductCategory>([
  "gur",
  "achar",
  "semai",
  "noodles",
  "kumro-bori",
]);

const VALID_BADGES = new Set([
  "best-seller",
  "winter-special",
  "popular",
  "pitha-best",
  "out-of-stock",
]);

function slugify(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function parseLineList(raw: FormDataEntryValue | null): string[] {
  return String(raw ?? "")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

export async function loginAdminAction(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const password = String(formData.get("password") ?? "");
  const nextPath = String(formData.get("next") ?? "/admin");
  const safeNext = nextPath.startsWith("/admin") ? nextPath : "/admin";

  if (!process.env.ADMIN_PASSWORD || password !== process.env.ADMIN_PASSWORD) {
    return { error: "পাসওয়ার্ড সঠিক নয়।" };
  }

  const token = await createAdminSessionToken();
  const cookieStore = await cookies();
  cookieStore.set(ADMIN_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  redirect(safeNext);
}

export async function logoutAdminAction() {
  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_COOKIE_NAME);
  redirect("/admin/login");
}

export async function createProductAction(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  if (!(await isAdminAuthenticated())) {
    return { error: "অনুমতি নেই। আবার লগইন করুন।" };
  }

  const name = String(formData.get("name") ?? "").trim();
  const slug = slugify(String(formData.get("slug") ?? ""));
  const price = Number(formData.get("price"));
  const rawOriginal = String(formData.get("originalPrice") ?? "").trim();
  const originalPrice = rawOriginal ? Number(rawOriginal) : null;
  const unit = String(formData.get("unit") ?? "").trim();
  const image = String(formData.get("image") ?? "").trim();
  const category = String(formData.get("category") ?? "") as ProductCategory;
  const shortNote = String(formData.get("shortNote") ?? "").trim();
  const inStock = formData.get("inStock") === "on";
  const status = formData.get("status") === "archived" ? "archived" : "active";
  const rawBadge = String(formData.get("badge") ?? "");
  const badge = VALID_BADGES.has(rawBadge) ? (rawBadge as any) : null;

  if (!name || !slug || !unit || !image || !VALID_CATEGORIES.has(category)) {
    return { error: "নাম, স্লাগ (ইংরেজি), ক্যাটাগরি, ইউনিট এবং মূল ছবি দিন।" };
  }

  if (!Number.isFinite(price) || price <= 0) {
    return { error: "সঠিক মূল্য দিন।" };
  }

  const galleryUrls = parseLineList(formData.get("gallery"));
  const videoLines = parseLineList(formData.get("facebookVideos"));
  const reviewUrls = parseLineList(formData.get("reviews"));

  try {
    await db.insert(products).values({
      id: slug,
      slug,
      name,
      price: Math.round(price),
      originalPrice: originalPrice !== null ? Math.round(originalPrice) : null,
      unit,
      image,
      category,
      shortNote: shortNote || null,
      inStock,
      status,
      badge,
    });

    if (galleryUrls.length > 0) {
      await db.insert(productGalleryImages).values(
        galleryUrls.map((url, idx) => ({
          productId: slug,
          imageUrl: url,
          sortOrder: idx,
        }))
      );
    }

    if (videoLines.length > 0) {
      const parsedVideos = videoLines
        .map((line, idx) => {
          const [fbUrl, thumbUrl] = line.split("|").map((s) => s.trim());
          if (!fbUrl) return null;
          return {
            id: `${slug}-vid-${idx + 1}`,
            productId: slug,
            facebookUrl: fbUrl,
            thumbnailUrl: thumbUrl || image,
            sortOrder: idx,
          };
        })
        .filter((v): v is NonNullable<typeof v> => v !== null);

      if (parsedVideos.length > 0) {
        await db.insert(productFacebookVideos).values(parsedVideos);
      }
    }

    if (reviewUrls.length > 0) {
      await db.insert(productReviewScreenshots).values(
        reviewUrls.map((url, idx) => ({
          productId: slug,
          imageUrl: url,
          sortOrder: idx,
        }))
      );
    }
  } catch {
    return {
      error: "এই স্লাগটি ইতিমধ্যে ব্যবহৃত হয়েছে অথবা ডাটাবেস ত্রুটি হয়েছে।",
    };
  }

  revalidatePath("/admin");
  revalidatePath("/products/all");
  redirect("/admin");
}

export async function updateProductAction(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  if (!(await isAdminAuthenticated())) {
    return { error: "অনুমতি নেই। আবার লগইন করুন।" };
  }

  const id = String(formData.get("id") ?? "").trim();
  const slug = String(formData.get("slug") ?? "").trim();
  const name = String(formData.get("name") ?? "").trim();
  const price = Number(formData.get("price"));
  const rawOriginal = String(formData.get("originalPrice") ?? "").trim();
  const originalPrice = rawOriginal ? Number(rawOriginal) : null;
  const unit = String(formData.get("unit") ?? "").trim();
  const image = String(formData.get("image") ?? "").trim();
  const category = String(formData.get("category") ?? "") as ProductCategory;
  const shortNote = String(formData.get("shortNote") ?? "").trim();
  const inStock = formData.get("inStock") === "on";
  const status = formData.get("status") === "archived" ? "archived" : "active";
  const rawBadge = String(formData.get("badge") ?? "");
  const badge = VALID_BADGES.has(rawBadge) ? (rawBadge as any) : null;

  if (
    !id ||
    !name ||
    !unit ||
    !image ||
    !VALID_CATEGORIES.has(category) ||
    !Number.isFinite(price) ||
    price <= 0
  ) {
    return { error: "সব প্রয়োজনীয় তথ্য সঠিকভাবে পূরণ করুন।" };
  }

  const galleryUrls = parseLineList(formData.get("gallery"));
  const videoLines = parseLineList(formData.get("facebookVideos"));
  const reviewUrls = parseLineList(formData.get("reviews"));

  await db
    .update(products)
    .set({
      name,
      price: Math.round(price),
      originalPrice: originalPrice !== null ? Math.round(originalPrice) : null,
      unit,
      image,
      category,
      shortNote: shortNote || null,
      inStock,
      status,
      badge,
    })
    .where(eq(products.id, id));

  await db
    .delete(productGalleryImages)
    .where(eq(productGalleryImages.productId, id));
  if (galleryUrls.length > 0) {
    await db.insert(productGalleryImages).values(
      galleryUrls.map((url, idx) => ({
        productId: id,
        imageUrl: url,
        sortOrder: idx,
      }))
    );
  }

  await db
    .delete(productFacebookVideos)
    .where(eq(productFacebookVideos.productId, id));
  if (videoLines.length > 0) {
    const parsedVideos = videoLines
      .map((line, idx) => {
        const [fbUrl, thumbUrl] = line.split("|").map((s) => s.trim());
        if (!fbUrl) return null;
        return {
          id: `${id}-vid-${idx + 1}`,
          productId: id,
          facebookUrl: fbUrl,
          thumbnailUrl: thumbUrl || image,
          sortOrder: idx,
        };
      })
      .filter((v): v is NonNullable<typeof v> => v !== null);

    if (parsedVideos.length > 0) {
      await db.insert(productFacebookVideos).values(parsedVideos);
    }
  }

  await db
    .delete(productReviewScreenshots)
    .where(eq(productReviewScreenshots.productId, id));
  if (reviewUrls.length > 0) {
    await db.insert(productReviewScreenshots).values(
      reviewUrls.map((url, idx) => ({
        productId: id,
        imageUrl: url,
        sortOrder: idx,
      }))
    );
  }

  revalidatePath("/admin");
  revalidatePath(`/admin/products/${id}`);
  revalidatePath("/products/all");
  if (slug) revalidatePath(`/products/${slug}`);

  return { success: "পণ্য সফলভাবে আপডেট হয়েছে।" };
}

export async function deleteProductAction(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  if (!(await isAdminAuthenticated())) {
    return { error: "অনুমতি নেই। আবার লগইন করুন।" };
  }

  const id = String(formData.get("id") ?? "").trim();
  const slug = String(formData.get("slug") ?? "").trim();

  if (!id) {
    return { error: "ডিলিট করার জন্য পণ্যের ID পাওয়া যায়নি।" };
  }

  try {
    await db
      .delete(productGalleryImages)
      .where(eq(productGalleryImages.productId, id));
    await db
      .delete(productFacebookVideos)
      .where(eq(productFacebookVideos.productId, id));
    await db
      .delete(productReviewScreenshots)
      .where(eq(productReviewScreenshots.productId, id));
    await db.delete(products).where(eq(products.id, id));
  } catch {
    return { error: "পণ্যটি ডিলিট করা যায়নি। আবার চেষ্টা করুন।" };
  }

  revalidatePath("/admin");
  revalidatePath("/products/all");
  if (slug) revalidatePath(`/products/${slug}`);
  redirect("/admin");
}

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "packing"
  | "shipped"
  | "delivered"
  | "cancelled";

const VALID_ORDER_STATUSES = new Set<OrderStatus>([
  "pending",
  "confirmed",
  "packing",
  "shipped",
  "delivered",
  "cancelled",
]);

export async function updateOrderStatusAction(
  orderId: string,
  status: OrderStatus
): Promise<ActionState> {
  if (!(await isAdminAuthenticated())) {
    return { error: "অনুমতি নেই। আবার লগইন করুন।" };
  }

  if (!orderId || !VALID_ORDER_STATUSES.has(status)) {
    return { error: "সঠিক স্ট্যাটাস নির্বাচন করুন।" };
  }

  try {
    await db
      .update(orders)
      .set({ status, updatedAt: new Date() })
      .where(eq(orders.id, orderId));
  } catch (err) {
    console.error("[updateOrderStatusAction] Failed:", err);
    return { error: "স্ট্যাটাস আপডেট করা যায়নি।" };
  }

  revalidatePath("/admin/orders");
  return { success: "অর্ডার স্ট্যাটাস আপডেট হয়েছে।" };
}

export async function updateOrderNoteAction(
  orderId: string,
  adminNote: string
): Promise<ActionState> {
  if (!(await isAdminAuthenticated())) {
    return { error: "অনুমতি নেই। আবার লগইন করুন।" };
  }

  if (!orderId) {
    return { error: "অর্ডার আইডি পাওয়া যায়নি।" };
  }

  try {
    await db
      .update(orders)
      .set({ adminNote: adminNote.trim() || null, updatedAt: new Date() })
      .where(eq(orders.id, orderId));
  } catch (err) {
    console.error("[updateOrderNoteAction] Failed:", err);
    return { error: "নোট সেভ করা যায়নি।" };
  }

  revalidatePath("/admin/orders");
  return { success: "নোট সেভ হয়েছে।" };
}

export async function deleteOrderAction(orderId: string): Promise<ActionState> {
  if (!(await isAdminAuthenticated())) {
    return { error: "অনুমতি নেই। আবার লগইন করুন।" };
  }

  if (!orderId) {
    return { error: "অর্ডার আইডি পাওয়া যায়নি।" };
  }

  try {
    await db.delete(orders).where(eq(orders.id, orderId));
  } catch (err) {
    console.error("[deleteOrderAction] Failed:", err);
    return { error: "অর্ডার ডিলিট করা যায়নি।" };
  }

  revalidatePath("/admin/orders");
  return { success: "অর্ডার ডিলিট হয়েছে।" };
}
