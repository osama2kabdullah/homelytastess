"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Grid, Navigation, Pagination, Keyboard } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import "swiper/css/grid";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/styles.css";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { toBanglaDigits } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

interface ProductReviewsProps {
  reviews?: string[];
  productName?: string;
}

export function ProductReviews({
  reviews = [],
  productName = "পণ্য",
}: ProductReviewsProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const swiperRef = useRef<SwiperType | null>(null);

  const reviewImages = useMemo(
    () => Array.from(new Set(reviews.filter(Boolean))),
    [reviews]
  );

  const slides = useMemo(
    () =>
      reviewImages.map((src, idx) => ({
        src,
        alt: `${productName} কাস্টমার রিভিউ ${idx + 1}`,
      })),
    [reviewImages, productName]
  );

  if (reviewImages.length === 0) return null;

  const openReviewInLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  // Mobile shows 4 per view (2x2), Desktop shows 10 per view (2x5)
  const hasMultiplePagesMobile = reviewImages.length > 4;
  const hasMultiplePagesDesktop = reviewImages.length > 10;

  return (
    <section id="product-reviews" aria-label="কাস্টমার রিভিউ" className="mt-8 sm:mt-12">
      <Separator className="mb-8 sm:mb-10" />

      <div className="relative">
        <Swiper
          modules={[Grid, Navigation, Pagination, Keyboard]}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          keyboard={{ enabled: true }}
          slidesPerView={2}
          slidesPerGroup={2}
          spaceBetween={10}
          grid={{
            rows: 2,
            fill: "row",
          }}
          breakpoints={{
            1024: {
              slidesPerView: 5,
              slidesPerGroup: 5,
              spaceBetween: 14,
              grid: {
                rows: 2,
                fill: "row",
              },
            },
          }}
          pagination={{
            clickable: true,
            dynamicBullets: true,
          }}
          className="!pb-8"
        >
          {reviewImages.map((src, idx) => (
            <SwiperSlide key={`${src}-${idx}`}>
              <button
                type="button"
                onClick={() => openReviewInLightbox(idx)}
                aria-label={`${productName} রিভিউ ${toBanglaDigits(idx + 1)} বড় করে দেখুন`}
                className="group relative aspect-square w-full cursor-zoom-in overflow-hidden rounded-[8px] border border-border bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:rounded-[10px]"
              >
                <Image
                  src={src}
                  alt={`${productName} রিভিউ ${idx + 1}`}
                  fill
                  sizes="(max-width: 1023px) 50vw, 20vw"
                  className="object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                />
              </button>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Left / Right Slide Controls */}
        {(hasMultiplePagesMobile || hasMultiplePagesDesktop) && (
          <>
            <Button
              type="button"
              variant="outline"
              size="icon-sm"
              onClick={() => swiperRef.current?.slidePrev()}
              aria-label="আগের রিভিউ"
              className={`absolute -left-1.5 top-[calc(50%-16px)] z-10 -translate-y-1/2 rounded-full bg-background/95 shadow-sm backdrop-blur-xs sm:-left-3 ${
                !hasMultiplePagesDesktop ? "lg:hidden" : ""
              }`}
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </Button>

            <Button
              type="button"
              variant="outline"
              size="icon-sm"
              onClick={() => swiperRef.current?.slideNext()}
              aria-label="পরের রিভিউ"
              className={`absolute -right-1.5 top-[calc(50%-16px)] z-10 -translate-y-1/2 rounded-full bg-background/95 shadow-sm backdrop-blur-xs sm:-right-3 ${
                !hasMultiplePagesDesktop ? "lg:hidden" : ""
              }`}
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </>
        )}
      </div>

      {/* Lightbox Popup with Zoom & Slide */}
      <Lightbox
        open={lightboxOpen}
        close={() => setLightboxOpen(false)}
        index={lightboxIndex}
        slides={slides}
        plugins={[Zoom]}
        zoom={{
          maxZoomPixelRatio: 3,
          zoomInMultiplier: 2,
          scrollToZoom: true,
        }}
        carousel={{ finite: slides.length <= 1 }}
        controller={{ closeOnBackdropClick: true }}
      />
    </section>
  );
}