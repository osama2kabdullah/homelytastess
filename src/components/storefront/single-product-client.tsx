"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Keyboard, Thumbs } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/thumbs";
import { ProductReviews } from "@/components/storefront/product-reviews";
import Lightbox, { type Slide } from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/styles.css";
import {
  ArrowLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  ShoppingBag,
  Play,
  Zap,
} from "lucide-react";
import { Product } from "@/types/storefront";
import { useCart } from "@/context/cart-context";
import { formatBDT, toBanglaDigits } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ProductPrice } from "./product-price";
import {
  WHATSAPP_NUMBER_DISPLAY,
  WHATSAPP_NUMBER_INTL,
  WhatsAppLogoIcon,
  WhatsAppNumberText,
} from "@/components/shared/whatsapp-button-content";

interface ProductVideoItem {
  id: string;
  youtubeId: string;
  title?: string;
}

interface SingleProductClientProps {
  product: Product & {
    gallery?: string[];
    youtubeVideos?: ProductVideoItem[];
    reviews?: string[];
  };
}

type MobileMediaItem =
  | { kind: "image"; key: string; src: string; alt: string; slideIndex: number }
  | {
      kind: "video";
      key: string;
      video: ProductVideoItem;
      videoId: string;
      thumbSrc: string;
      slideIndex: number;
    };

function extractYouTubeId(input: string): string {
  const trimmed = input.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;

  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/,
  ];
  for (const pattern of patterns) {
    const match = trimmed.match(pattern);
    if (match?.[1]) return match[1];
  }
  return trimmed;
}

function YouTubeEmbedCard({
  video,
  fallbackThumb,
  productName,
  compact = false,
  onOpenPopup,
}: {
  video: ProductVideoItem;
  fallbackThumb: string;
  productName: string;
  compact?: boolean;
  onOpenPopup?: () => void;
}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoId = useMemo(() => extractYouTubeId(video.youtubeId), [video.youtubeId]);
  const thumbSrc = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;

  const handleTrigger = () => {
    if (onOpenPopup) {
      onOpenPopup();
    } else {
      setIsPlaying(true);
    }
  };

  return (
    <Card className="h-full overflow-hidden border-border bg-card p-0">
      <div
        className={
          compact
            ? "relative h-full w-full bg-muted"
            : "relative aspect-video w-full bg-muted"
        }
      >
        {!onOpenPopup && isPlaying ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
            title={video.title || `${productName} ভিডিও`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="h-full w-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={handleTrigger}
            aria-label={`${video.title || productName} ভিডিও প্লে করুন`}
            className="group relative flex h-full w-full items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Image
              src={thumbSrc}
              alt={video.title || `${productName} ভিডিও থাম্বনেইল`}
              fill
              sizes={compact ? "50vw" : "(max-width: 1023px) 100vw, 50vw"}
              className="object-cover transition-transform duration-200 group-hover:scale-[1.02]"
              onError={(e) => {
                const target = e.currentTarget;
                if (target.src !== fallbackThumb) {
                  target.src = fallbackThumb;
                }
              }}
            />
            <span className="absolute inset-0 bg-black/25 transition-colors group-hover:bg-black/35" />
            <span
              className={`relative z-10 flex items-center justify-center rounded-full bg-background/95 text-foreground shadow-md transition-transform group-hover:scale-105 ${
                compact ? "h-10 w-10" : "h-12 w-12"
              }`}
            >
              <Play
                className={`ml-0.5 fill-current ${compact ? "h-4 w-4" : "h-5 w-5"}`}
                aria-hidden="true"
              />
            </span>
          </button>
        )}
      </div>

      {!compact && video.title && (
        <div className="flex items-center gap-2 border-t px-3.5 py-2.5 text-xs font-medium text-foreground sm:text-sm">
          <Play className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
          <span className="line-clamp-1">{video.title}</span>
        </div>
      )}
    </Card>
  );
}

export function SingleProductClient({ product }: SingleProductClientProps) {
  const router = useRouter();
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState<number>(1);
  const [addedToBag, setAddedToBag] = useState<boolean>(false);
  const [desktopIndex, setDesktopIndex] = useState<number>(0);
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null);
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);
  const [lightboxIndex, setLightboxIndex] = useState<number>(0);
  const addedTimerRef = useRef<number | null>(null);
  const swiperRef = useRef<SwiperType | null>(null);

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
    () => product.youtubeVideos ?? [],
    [product.youtubeVideos]
  );

  const imageSlides = useMemo<Slide[]>(
    () =>
      images.map((src, idx) => ({
        src,
        alt: `${product.name} ছবি ${idx + 1}`,
      })),
    [images, product.name]
  );

  const mobileMediaItems = useMemo<MobileMediaItem[]>(() => {
    const combined: MobileMediaItem[] = [
      ...images.map((src, idx) => ({
        kind: "image" as const,
        key: `img-${src}-${idx}`,
        src,
        alt: `${product.name} ছবি ${idx + 1}`,
        slideIndex: idx,
      })),
      ...videos.map((video, idx) => {
        const videoId = extractYouTubeId(video.youtubeId);
        return {
          kind: "video" as const,
          key: `vid-${video.id}`,
          video,
          videoId,
          thumbSrc: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
          slideIndex: images.length + idx,
        };
      }),
    ];
    return combined.slice(0, 4);
  }, [images, videos, product.name]);

  const lightboxSlides = useMemo<Slide[]>(() => {
    const videoSlides: Slide[] = mobileMediaItems
      .filter((item): item is Extract<MobileMediaItem, { kind: "video" }> => item.kind === "video")
      .map((item) => ({
        type: "video" as const,
        title: item.video.title || `${product.name} ভিডিও`,
        poster: item.thumbSrc,
        sources: [
          {
            src: `https://www.youtube-nocookie.com/embed/${item.videoId}?autoplay=1&rel=0`,
            type: "video/mp4",
          },
        ],
      }));

    return [...imageSlides, ...videoSlides];
  }, [imageSlides, mobileMediaItems, product.name]);

  const safeDesktopIndex = Math.min(
    desktopIndex,
    Math.max(0, images.length - 1)
  );
  const totalPrice = product.price * quantity;

  const whatsappUrl = useMemo(() => {
    const text = [
      "আপু,",
      `আমি "${product.name}" (১ ${product.unit} × ${toBanglaDigits(quantity)}) অর্ডার করতে চাচ্ছি।`,
      `মোট মূল্য: ${formatBDT(totalPrice)}`,
    ].join("\n");

    return `https://wa.me/${WHATSAPP_NUMBER_INTL}?text=${encodeURIComponent(text)}`;
  }, [product.name, product.unit, quantity, totalPrice]);

  const openMediaInLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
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
        {/* Media Column: Mobile 2x2 Grid (Images + Videos, max 4) -> Lightbox; Desktop Left Thumbs (xl+) / Bottom Thumbs (lg) */}
        <div className="lg:col-span-6">
          {/* Mobile View (< 1024px): 2 per row, up to 4 items total including embedded videos */}
          <div className="grid grid-cols-2 gap-2.5 lg:hidden">
            {mobileMediaItems.map((item, idx) =>
              item.kind === "image" ? (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => openMediaInLightbox(item.slideIndex)}
                  aria-label={`${product.name} ছবি ${toBanglaDigits(idx + 1)} বড় করে দেখুন`}
                  className="group relative aspect-square w-full overflow-hidden rounded-[8px] border border-border bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    priority={idx === 0}
                    sizes="50vw"
                    className="object-cover transition-transform duration-150 group-hover:scale-[1.03]"
                  />
                </button>
              ) : (
                <div
                  key={item.key}
                  className="aspect-square w-full overflow-hidden rounded-[8px]"
                >
                  <YouTubeEmbedCard
                    video={item.video}
                    fallbackThumb={product.image}
                    productName={product.name}
                    compact
                    onOpenPopup={() => openMediaInLightbox(item.slideIndex)}
                  />
                </div>
              )
            )}
          </div>

          {/* Desktop View (>= 1024px): Left column on xl+, bottom row when desktop width gets smaller (lg) */}
          <div className="hidden lg:flex lg:flex-col lg:gap-3 xl:flex-row xl:items-start">
            {images.length > 1 && (
              <Swiper
                modules={[Thumbs]}
                onSwiper={setThumbsSwiper}
                watchSlidesProgress
                slidesPerView={4}
                spaceBetween={8}
                direction="horizontal"
                breakpoints={{
                  1280: {
                    direction: "vertical",
                    slidesPerView: 4,
                    spaceBetween: 8,
                  },
                }}
                className="order-2 w-full xl:order-1 xl:h-[460px] xl:w-[76px] xl:shrink-0"
              >
                {images.map((src, idx) => (
                  <SwiperSlide
                    key={`thumb-${src}-${idx}`}
                    className="xl:!h-[76px] xl:!w-[76px]"
                  >
                    <button
                      type="button"
                      onClick={() => swiperRef.current?.slideToLoop(idx)}
                      aria-label={`${product.name} থাম্বনেইল ${toBanglaDigits(idx + 1)}`}
                      className={`relative aspect-square h-full w-full overflow-hidden rounded-[8px] border bg-muted transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                        safeDesktopIndex === idx
                          ? "border-foreground ring-1 ring-foreground"
                          : "border-border opacity-75 hover:opacity-100"
                      }`}
                    >
                      <Image
                        src={src}
                        alt={`${product.name} থাম্বনেইল ${idx + 1}`}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </button>
                  </SwiperSlide>
                ))}
              </Swiper>
            )}

            <div className="group relative order-1 aspect-square w-full flex-1 overflow-hidden rounded-[10px] border border-border bg-muted xl:order-2">
              <Swiper
                modules={[Navigation, Pagination, Keyboard, Thumbs]}
                onSwiper={(swiper) => {
                  swiperRef.current = swiper;
                }}
                onSlideChange={(swiper) => {
                  setDesktopIndex(swiper.realIndex);
                }}
                thumbs={{
                  swiper:
                    thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null,
                }}
                loop={images.length > 1}
                keyboard={{ enabled: true }}
                pagination={
                  images.length > 1
                    ? {
                        clickable: true,
                        dynamicBullets: true,
                      }
                    : false
                }
                className="h-full w-full"
              >
                {images.map((src, idx) => (
                  <SwiperSlide key={`${src}-${idx}`} className="h-full w-full">
                    <button
                      type="button"
                      onClick={() => openMediaInLightbox(idx)}
                      aria-label={`${product.name} জুম করে দেখুন`}
                      className="relative block h-full w-full cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <Image
                        src={src}
                        alt={`${product.name} ছবি ${idx + 1}`}
                        fill
                        priority={idx === 0}
                        sizes="50vw"
                        className="object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                      />
                    </button>
                  </SwiperSlide>
                ))}
              </Swiper>

              {images.length > 1 && (
                <>
                  <Button
                    type="button"
                    variant="outline"
                    size="icon-sm"
                    onClick={() => swiperRef.current?.slidePrev()}
                    aria-label="আগের ছবি"
                    className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-background/90 backdrop-blur-xs"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </Button>

                  <Button
                    type="button"
                    variant="outline"
                    size="icon-sm"
                    onClick={() => swiperRef.current?.slideNext()}
                    aria-label="পরের ছবি"
                    className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-background/90 backdrop-blur-xs"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* High-Conversion Purchase Box + Description + Embedded YouTube Videos Below */}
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

          {/* Embedded YouTube Videos Below Buy Buttons (Desktop only) */}
          {videos.length > 0 && (
            <div className="hidden space-y-3 pt-2 lg:block">
              <h2 className="text-sm font-bold text-foreground sm:text-base">
                ভিডিওতে দেখুন
              </h2>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {videos.map((video) => (
                  <YouTubeEmbedCard
                    key={video.id}
                    video={video}
                    fallbackThumb={product.image}
                    productName={product.name}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <ProductReviews
        reviews={product.reviews}
        productName={product.name}
      />

      {/* Lightbox Slider with Zoom for Images & YouTube Embeds */}
      <Lightbox
        open={lightboxOpen}
        close={() => setLightboxOpen(false)}
        index={lightboxIndex}
        slides={lightboxSlides}
        plugins={[Zoom]}
        zoom={{
          maxZoomPixelRatio: 3,
          zoomInMultiplier: 2,
          scrollToZoom: true,
        }}
        render={{
          slide: ({ slide }) => {
            if (slide.type === "video") {
              const src = slide.sources?.[0]?.src;
              if (!src) return null;
              return (
                <div className="flex h-full w-full items-center justify-center px-3">
                  <div className="aspect-video w-full max-w-3xl overflow-hidden rounded-[10px] bg-black shadow-lg">
                    <iframe
                      src={src}
                      title={slide.title || `${product.name} ভিডিও`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      className="h-full w-full border-0"
                    />
                  </div>
                </div>
              );
            }
            return undefined;
          },
        }}
        carousel={{ finite: lightboxSlides.length <= 1 }}
        controller={{ closeOnBackdropClick: true }}
      />
    </div>
  );
}