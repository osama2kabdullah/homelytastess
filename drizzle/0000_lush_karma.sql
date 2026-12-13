CREATE TYPE "public"."product_badge" AS ENUM('best-seller', 'winter-special', 'popular', 'pitha-best', 'out-of-stock');--> statement-breakpoint
CREATE TYPE "public"."product_category" AS ENUM('gur', 'achar', 'semai', 'noodles', 'kumro-bori');--> statement-breakpoint
CREATE TYPE "public"."product_status" AS ENUM('active', 'archived');--> statement-breakpoint
CREATE TABLE "product_facebook_videos" (
	"id" text PRIMARY KEY NOT NULL,
	"product_id" text NOT NULL,
	"thumbnail_url" text NOT NULL,
	"facebook_url" text NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL
);
--> statement-breakpoint
CREATE TABLE "product_gallery_images" (
	"id" serial PRIMARY KEY NOT NULL,
	"product_id" text NOT NULL,
	"image_url" text NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL
);
--> statement-breakpoint
CREATE TABLE "product_review_screenshots" (
	"id" serial PRIMARY KEY NOT NULL,
	"product_id" text NOT NULL,
	"image_url" text NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL
);
--> statement-breakpoint
CREATE TABLE "products" (
	"id" text PRIMARY KEY NOT NULL,
	"slug" text NOT NULL,
	"name" text NOT NULL,
	"price" integer NOT NULL,
	"original_price" integer,
	"status" "product_status" DEFAULT 'active' NOT NULL,
	"unit" text NOT NULL,
	"image" text NOT NULL,
	"in_stock" boolean DEFAULT true NOT NULL,
	"category" "product_category" NOT NULL,
	"short_note" text,
	"badge" "product_badge",
	"created_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "products_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
ALTER TABLE "product_facebook_videos" ADD CONSTRAINT "product_facebook_videos_product_id_products_id_fk" FOREIGN KEY ("product_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "product_gallery_images" ADD CONSTRAINT "product_gallery_images_product_id_products_id_fk" FOREIGN KEY ("product_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "product_review_screenshots" ADD CONSTRAINT "product_review_screenshots_product_id_products_id_fk" FOREIGN KEY ("product_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;