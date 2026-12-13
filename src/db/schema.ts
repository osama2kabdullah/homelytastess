import {
  pgTable,
  pgEnum,
  serial,
  text,
  integer,
  boolean,
  timestamp,
} from "drizzle-orm/pg-core";

export const productCategoryEnum = pgEnum("product_category", [
  "gur",
  "achar",
  "semai",
  "noodles",
  "kumro-bori",
]);

export const productStatusEnum = pgEnum("product_status", [
  "active",
  "archived",
]);

export const productBadgeEnum = pgEnum("product_badge", [
  "best-seller",
  "winter-special",
  "popular",
  "pitha-best",
  "out-of-stock",
]);

export const orderStatusEnum = pgEnum("order_status", [
  "pending",     // নতুন অর্ডার (New)
  "confirmed",   // কল করে নিশ্চিত (Confirmed)
  "packing",     // প্যাকিং চলছে (Packing)
  "shipped",     // কুরিয়ারে পাঠানো হয়েছে (Shipped)
  "delivered",   // ডেলিভারি সম্পন্ন (Delivered)
  "cancelled",   // বাতিল (Cancelled)
]);

export const deliveryZoneEnum = pgEnum("delivery_zone", [
  "dhaka",
  "outside",
]);

export const products = pgTable("products", {
  id: text("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  price: integer("price").notNull(),
  originalPrice: integer("original_price"),
  status: productStatusEnum("status").notNull().default("active"),
  unit: text("unit").notNull(),
  image: text("image").notNull(),
  inStock: boolean("in_stock").notNull().default(true),
  category: productCategoryEnum("category").notNull(),
  shortNote: text("short_note"),
  badge: productBadgeEnum("badge"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const productGalleryImages = pgTable("product_gallery_images", {
  id: serial("id").primaryKey(),
  productId: text("product_id")
    .notNull()
    .references(() => products.id, { onDelete: "cascade" }),
  imageUrl: text("image_url").notNull(),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const productFacebookVideos = pgTable("product_facebook_videos", {
  id: text("id").primaryKey(),
  productId: text("product_id")
    .notNull()
    .references(() => products.id, { onDelete: "cascade" }),
  thumbnailUrl: text("thumbnail_url").notNull(),
  facebookUrl: text("facebook_url").notNull(),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const productReviewScreenshots = pgTable("product_review_screenshots", {
  id: serial("id").primaryKey(),
  productId: text("product_id")
    .notNull()
    .references(() => products.id, { onDelete: "cascade" }),
  imageUrl: text("image_url").notNull(),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const orders = pgTable("orders", {
  id: text("id").primaryKey(), // e.g., "GS-4829"
  customerName: text("customer_name").notNull(),
  phone: text("phone").notNull(),
  deliveryZone: deliveryZoneEnum("delivery_zone").notNull().default("dhaka"),
  address: text("address").notNull(),
  customerNote: text("customer_note"),
  adminNote: text("admin_note"), // Courier tracking ID / call notes
  subtotal: integer("subtotal").notNull(),
  deliveryCharge: integer("delivery_charge").notNull(),
  total: integer("total").notNull(),
  paymentMethod: text("payment_method").notNull().default("cod"),
  status: orderStatusEnum("status").notNull().default("pending"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const orderItems = pgTable("order_items", {
  id: serial("id").primaryKey(),
  orderId: text("order_id")
    .notNull()
    .references(() => orders.id, { onDelete: "cascade" }),
  productId: text("product_id").notNull(),
  productName: text("product_name").notNull(),
  unit: text("unit").notNull(),
  unitPrice: integer("unit_price").notNull(),
  quantity: integer("quantity").notNull(),
  lineTotal: integer("line_total").notNull(),
});
