"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronDown, ChevronUp, Star } from "lucide-react";
import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/styles.css";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/shared/section-heading";

export interface ReviewScreenshotItem {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
}

// Replace with your 20+ real mobile review screenshots in public/images/reviews/
const REVIEW_SCREENSHOTS: ReviewScreenshotItem[] = [
  {
    id: "rev-1",
    src: "/images/reviews/review-01.jpg",
    alt: "ক্রেতার পাঠানো রিভিউ স্ক্রিনশট ১",
    width: 1080,
    height: 1920,
  },
  {
    id: "rev-2",
    src: "/images/reviews/review-02.jpg",
    alt: "ক্রেতার পাঠানো রিভিউ স্ক্রিনশট ২",
    width: 1080,
    height: 1440,
  },
  {
    id: "rev-3",
    src: "/images/reviews/review-03.jpg",
    alt: "ক্রেতার পাঠানো রিভিউ স্ক্রিনশট ৩",
    width: 1080,
    height: 1080,
  },
  {
    id: "rev-4",
    src: "/images/reviews/review-04.jpg",
    alt: "ক্রেতার পাঠানো রিভিউ স্ক্রিনশট ৪",
    width: 1080,
    height: 1920,
  },
  {
    id: "rev-5",
    src: "/images/reviews/review-05.jpg",
    alt: "ক্রেতার পাঠানো রিভিউ স্ক্রিনশট ৫",
    width: 1080,
    height: 1350,
  },
  {
    id: "rev-6",
    src: "/images/reviews/review-06.jpg",
    alt: "ক্রেতার পাঠানো রিভিউ স্ক্রিনশট ৬",
    width: 1080,
    height: 1920,
  },
  {
    id: "rev-7",
    src: "/images/reviews/review-07.jpg",
    alt: "ক্রেতার পাঠানো রিভিউ স্ক্রিনশট ৭",
    width: 1080,
    height: 1080,
  },
  {
    id: "rev-8",
    src: "/images/reviews/review-08.jpg",
    alt: "ক্রেতার পাঠানো রিভিউ স্ক্রিনশট ৮",
    width: 1080,
    height: 1920,
  },
  {
    id: "rev-9",
    src: "/images/reviews/review-09.jpg",
    alt: "ক্রেতার পাঠানো রিভিউ স্ক্রিনশট ৯",
    width: 1080,
    height: 1600,
  },
  {
    id: "rev-10",
    src: "/images/reviews/review-10.jpg",
    alt: "ক্রেতার পাঠানো রিভিউ স্ক্রিনশট ১০",
    width: 1080,
    height: 1920,
  },
  {
    id: "rev-11",
    src: "/images/reviews/review-11.jpg",
    alt: "ক্রেতার পাঠানো রিভিউ স্ক্রিনশট ১১",
    width: 1080,
    height: 1920,
  },
  {
    id: "rev-12",
    src: "/images/reviews/review-12.jpg",
    alt: "ক্রেতার পাঠানো রিভিউ স্ক্রিনশট ১২",
    width: 1080,
    height: 1440,
  },
  {
    id: "rev-13",
    src: "/images/reviews/review-13.jpg",
    alt: "ক্রেতার পাঠানো রিভিউ স্ক্রিনশট ১৩",
    width: 1080,
    height: 1080,
  },
  {
    id: "rev-14",
    src: "/images/reviews/review-14.jpg",
    alt: "ক্রেতার পাঠানো রিভিউ স্ক্রিনশট ১৪",
    width: 1080,
    height: 1920,
  },
  {
    id: "rev-15",
    src: "/images/reviews/review-15.jpg",
    alt: "ক্রেতার পাঠানো রিভিউ স্ক্রিনশট ১৫",
    width: 1080,
    height: 1350,
  },
  {
    id: "rev-16",
    src: "/images/reviews/review-16.jpg",
    alt: "ক্রেতার পাঠানো রিভিউ স্ক্রিনশট ১৬",
    width: 1080,
    height: 1920,
  },
  {
    id: "rev-17",
    src: "/images/reviews/review-17.jpg",
    alt: "ক্রেতার পাঠানো রিভিউ স্ক্রিনশট ১৭",
    width: 1080,
    height: 1080,
  },
  {
    id: "rev-18",
    src: "/images/reviews/review-18.jpg",
    alt: "ক্রেতার পাঠানো রিভিউ স্ক্রিনশট ১৮",
    width: 1080,
    height: 1920,
  },
  {
    id: "rev-19",
    src: "/images/reviews/review-19.jpg",
    alt: "ক্রেতার পাঠানো রিভিউ স্ক্রিনশট ১৯",
    width: 1080,
    height: 1600,
  },
  {
    id: "rev-20",
    src: "/images/reviews/review-20.jpg",
    alt: "ক্রেতার পাঠানো রিভিউ স্ক্রিনশট ২০",
    width: 1080,
    height: 1920,
  },
];

export function ReviewScreenshotsSection() {
  const [expanded, setExpanded] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number>(-1);
  const items = REVIEW_SCREENSHOTS;

  const canExpand = items.length > 4;

  const slides = items.map((item) => ({
    src: item.src,
    alt: item.alt,
    width: item.width,
    height: item.height,
  }));

  return (
    <section
      id="reviews"
      className="mx-auto max-w-[1320px] border-t border-border px-3 py-12 sm:px-6 md:py-16"
    >
      <SectionHeading
        eyebrow={
          <span className="inline-flex items-center gap-1.5 text-[#D97706]">
            <Star className="h-4 w-4 fill-current" aria-hidden="true" />
            <Star className="h-4 w-4 fill-current" aria-hidden="true" />
            <Star className="h-4 w-4 fill-current" aria-hidden="true" />
            <Star className="h-4 w-4 fill-current" aria-hidden="true" />
            <Star className="h-4 w-4 fill-current" aria-hidden="true" />
          </span>
        }
        title="আমরা সততার সঙ্গে পণ্য সরবরাহ করছি"
      />

      {/* Grid-only Masonry (Never a Slider): 1st row + half of 2nd row visible initially */}
      <div className="relative">
        <div
          className={`columns-2 gap-2.5 sm:columns-3 sm:gap-4 lg:columns-4 xl:columns-5 ${
            !expanded && canExpand
              ? "max-h-[430px] overflow-hidden sm:max-h-[470px] lg:max-h-[510px]"
              : ""
          }`}
        >
          {items.map((item, index) => (
            <Button
              key={item.id}
              type="button"
              variant="ghost"
              onClick={() => setLightboxIndex(index)}
              aria-label={`${item.alt} বড় করে দেখুন`}
              className="group mb-2.5 block h-auto w-full cursor-zoom-in break-inside-avoid rounded-lg border border-border bg-muted p-0 text-left transition-colors hover:border-neutral-400 sm:mb-4"
            >
              <Image
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                sizes="(max-width: 639px) 50vw, (max-width: 1023px) 33vw, (max-width: 1279px) 25vw, 20vw"
                className="h-auto w-full cursor-zoom-in object-contain transition-transform duration-150 group-hover:scale-[1.01]"
              />
            </Button>
          ))}
        </div>

        {/* Soft Bottom Fade Shadow Over Half-Visible 2nd Row */}
        {!expanded && canExpand && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-background via-background/85 to-transparent"
          />
        )}
      </div>

      {/* Expand / Collapse Button With Shadow Below */}
      {canExpand && (
        <div className="relative z-10 -mt-3 flex justify-center">
          {!expanded ? (
            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={() => setExpanded(true)}
              className="h-11 rounded-[8px] border-border bg-background px-6 text-sm font-medium text-foreground shadow-[0_14px_34px_rgba(0,0,0,0.14)] transition-colors duration-150 hover:bg-muted"
            >
              <span>আরও রিভিউ দেখুন</span>
              <ChevronDown className="ml-1.5 h-4 w-4" aria-hidden="true" />
            </Button>
          ) : (
            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={() => setExpanded(false)}
              className="mt-5 h-11 rounded-[8px] border-border bg-background px-6 text-sm font-medium text-foreground shadow-[0_6px_16px_rgba(0,0,0,0.08)] transition-colors duration-150 hover:bg-muted"
            >
              <span>কম করে দেখুন</span>
              <ChevronUp className="ml-1.5 h-4 w-4" aria-hidden="true" />
            </Button>
          )}
        </div>
      )}

      {/* Full-Screen Slideable Review Lightbox */}
      <Lightbox
        open={lightboxIndex >= 0}
        close={() => setLightboxIndex(-1)}
        index={lightboxIndex >= 0 ? lightboxIndex : 0}
        slides={slides}
        plugins={[Zoom]}
        carousel={{ finite: false }}
        controller={{ closeOnBackdropClick: true }}
        zoom={{
          maxZoomPixelRatio: 3,
          zoomInMultiplier: 2,
          scrollToZoom: true,
        }}
      />
    </section>
  );
}