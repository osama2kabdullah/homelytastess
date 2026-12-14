"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Check, Minus, Plus, ShoppingBag, Zap } from "lucide-react";
import { ProcessVideo, Product } from "@/types/storefront";
import { useCart } from "@/context/cart-context";
import { formatBDT, toBanglaDigits } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ProductPrice } from "./product-price";
import { ProductReviews } from "./product-reviews";
import { ProductMediaGallery } from "./product-media-gallery";
import { ProductVideoSlider } from "./product-video-slider";
import {
  WHATSAPP_NUMBER_DISPLAY,
  WHATSAPP_NUMBER_INTL,
  WhatsAppLogoIcon,
  WhatsAppNumberText,
} from "@/components/shared/whatsapp-button-content";

interface SingleProductClientProps {
  product: Product & {
    gallery?: string[];
    facebookVideos?: ProcessVideo[];
    reviews?: string[];
  };
}

export function SingleProductClient({ product }: SingleProductClientProps) {
  const router = useRouter();
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState<number>(1);
  const [addedToBag, setAddedToBag] = useState<boolean>(false);
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);
  const addedTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (addedTimerRef.current !== null) {
        window.clearTimeout(addedTimerRef.current);
      }
    };
  }, []);

  const images = useMemo(() => {
    const raw =
      product.gallery && product.gallery.length > 0
        ? product.gallery
        : [product.image];
    return Array.from(new Set(raw.filter(Boolean)));
  }, [product.gallery, product.image]);

  const videos = useMemo(
    () => [],
    []
  );
  // const videos = useMemo(
  //   () => product.facebookVideos ?? [],
  //   [product.facebookVideos]
  // );

  const totalPrice = product.price * quantity;

  const whatsappUrl = useMemo(() => {
    const text = [
      "আপু,",
      `আমি "${product.name}" (১ ${product.unit} × ${toBanglaDigits(quantity)}) অর্ডার করতে চাচ্ছি।`,
      `মোট মূল্য: ${formatBDT(totalPrice)}`,
    ].join("\n");

    return `https://wa.me/${WHATSAPP_NUMBER_INTL}?text=${encodeURIComponent(text)}`;
  }, [product.name, product.unit, quantity, totalPrice]);

  const handleToggleVideo = (videoId: string) => {
    setPlayingVideoId((prev) => (prev === videoId ? null : videoId));
  };

  const handleAddToBag = () => {
    if (!product.inStock) return;
    addItem(product, quantity, true);
    setAddedToBag(true);
    if (addedTimerRef.current !== null) {
      window.clearTimeout(addedTimerRef.current);
    }
    addedTimerRef.current = window.setTimeout(() => {
      setAddedToBag(false);
    }, 1800);
  };

  const handleOrderNow = () => {
    if (!product.inStock) return;
    router.push(
      `/checkout?product=${encodeURIComponent(product.slug)}&qty=${quantity}`
    );
  };

  return (
    <div className="mx-auto max-w-[1320px] px-3 pt-4 pb-10 sm:px-6 sm:pt-6 md:pb-12">
      {/* Back to Storefront */}
      <div className="mb-4 sm:mb-6">
        <Link
          href="/products/all"
          className="inline-flex h-9 items-center gap-1.5 rounded-[8px] px-2 text-xs font-medium text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-sm"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>সকল পণ্য দেখুন</span>
        </Link>
      </div>

      {/* Main Product Layout */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-10">
        {/* Media Column */}
        <div className="lg:col-span-6">
          <ProductMediaGallery
            productName={product.name}
            images={images}
            videos={videos}
            fallbackImage={product.image}
            playingVideoId={playingVideoId}
            onToggleVideo={handleToggleVideo}
          />
        </div>

        {/* High-Conversion Purchase Box + Description + Desktop Video Slider */}
        <div className="space-y-5 lg:col-span-6">
          <div className="space-y-2">
            <h1 className="text-2xl font-bold leading-snug text-foreground sm:text-3xl">
              {product.name}
            </h1>

            <ProductPrice
              price={product.price}
              originalPrice={product.originalPrice}
              unit={product.unit}
              reviewCount={product.reviews?.length}
            />

            {product.shortNote && (
              <p className="pt-1 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                {product.shortNote}
              </p>
            )}
          </div>

          {/* Quantity & Subtotal */}
          <div className="flex items-center justify-between gap-4 rounded-[10px] border border-border bg-muted/40 px-4 py-3">
            <span className="text-xs font-semibold text-foreground sm:text-sm">
              পরিমাণ ({product.unit})
            </span>

            <div className="flex items-center gap-2.5">
              <Button
                type="button"
                variant="outline"
                size="icon-sm"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="পরিমাণ কমান"
                className="rounded-[8px] bg-background"
              >
                <Minus className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>

              <span className="min-w-7 text-center text-sm font-bold tabular-nums sm:text-base">
                {toBanglaDigits(quantity)}
              </span>

              <Button
                type="button"
                variant="outline"
                size="icon-sm"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="পরিমাণ বাড়ান"
                className="rounded-[8px] bg-background"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
            </div>

            <div className="text-right tabular-nums">
              <span className="block text-[11px] text-muted-foreground">
                সর্বমোট
              </span>
              <span className="text-base font-bold text-foreground sm:text-lg">
                {formatBDT(totalPrice)}
              </span>
            </div>
          </div>

          {/* Primary Conversion Actions */}
          <div className="space-y-2.5">
            <Button
              type="button"
              size="lg"
              disabled={!product.inStock}
              onClick={handleOrderNow}
              className="h-11 w-full rounded-[8px] text-sm font-medium"
            >
              <Zap className="mr-1.5 h-4 w-4" aria-hidden="true" />
              <span>{product.inStock ? "এখনই অর্ডার করুন" : "স্টক শেষ"}</span>
            </Button>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <Button
                type="button"
                variant="outline"
                size="lg"
                disabled={!product.inStock}
                onClick={handleAddToBag}
                className={`h-11 w-full rounded-[8px] text-sm font-medium hover:animation-none focus-visible:animation-none ${
                  product.inStock && !addedToBag ? "animate-bag-nudge" : ""
                }`}
              >
                {addedToBag ? (
                  <>
                    <Check
                      className="mr-1.5 h-4 w-4 text-success"
                      aria-hidden="true"
                    />
                    <span>ব্যাগে যোগ হয়েছে</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag
                      className="mr-1.5 h-4 w-4"
                      aria-hidden="true"
                    />
                    <span>ব্যাগে যোগ করুন</span>
                  </>
                )}
              </Button>

              <Button
                render={
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`WhatsApp (${WHATSAPP_NUMBER_DISPLAY})-এ অর্ডার করুন`}
                  />
                }
                variant="outline"
                size="lg"
                nativeButton={false}
                className="h-11 w-full justify-center gap-2 rounded-[8px] text-xs font-medium sm:text-sm"
              >
                <WhatsAppLogoIcon className="h-4 w-4 shrink-0" />
                <WhatsAppNumberText />
              </Button>
            </div>
          </div>

          <Separator />

          {/* Short Trust & Homemade Assurance */}
          <ul className="space-y-2 text-xs text-muted-foreground sm:text-sm">
            <li className="flex items-center gap-2">
              <Check
                className="h-4 w-4 shrink-0 text-success"
                aria-hidden="true"
              />
              <span>রাজশাহী থেকে নিজস্ব তদারকিতে প্রস্তুত ও প্যাকিং</span>
            </li>
            <li className="flex items-center gap-2">
              <Check
                className="h-4 w-4 shrink-0 text-success"
                aria-hidden="true"
              />
              <span>সারা বাংলাদেশে কুরিয়ার ও ক্যাশ অন ডেলিভারি সুবিধা</span>
            </li>
          </ul>

          {/* Desktop Horizontal Video Slider */}
          <ProductVideoSlider
            videos={videos}
            playingVideoId={playingVideoId}
            onToggleVideo={handleToggleVideo}
          />
        </div>
      </div>

      <ProductReviews reviews={product.reviews} productName={product.name} />
    </div>
  );
}
