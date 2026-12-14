"use client";

import Image from "next/image";
import { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { Thumbs } from "swiper/modules";
import type { Swiper as SwiperInstance } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/thumbs";

import { Button } from "@/components/ui/button";

export interface ProductGalleryImage {
  src: string;
  alt: string;
}

interface ProductImageGalleryProps {
  images: ProductGalleryImage[];
  className?: string;
}

export function ProductImageGallery({
  images,
  className,
}: ProductImageGalleryProps) {
  const [thumbnailSwiper, setThumbnailSwiper] = useState<SwiperInstance | null>(
    null
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  if (images.length === 0) {
    return null;
  }

  const lightboxSlides = images.map(({ src, alt }) => ({ src, alt }));

  return (
    <section className={className} aria-label="Product images">
      <Swiper
        modules={[Thumbs]}
        thumbs={{
          swiper:
            thumbnailSwiper && !thumbnailSwiper.destroyed
              ? thumbnailSwiper
              : null,
        }}
        onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
        className="aspect-square w-full overflow-hidden rounded-lg bg-muted"
      >
        {images.map((image, index) => (
          <SwiperSlide key={`${image.src}-${index}`}>
            <Button
              type="button"
              variant="ghost"
              className="relative block size-full h-auto cursor-zoom-in rounded-none p-0"
              onClick={() => setLightboxOpen(true)}
              aria-label={`View image ${index + 1} full screen`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                priority={index === 0}
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-contain"
              />
            </Button>
          </SwiperSlide>
        ))}
      </Swiper>

      {images.length > 1 && (
        <Swiper
          modules={[Thumbs]}
          onSwiper={setThumbnailSwiper}
          watchSlidesProgress
          slidesPerView={4}
          spaceBetween={8}
          breakpoints={{
            640: { slidesPerView: 5, spaceBetween: 12 },
          }}
          className="mt-3 w-full"
          aria-label="Product image thumbnails"
        >
          {images.map((image, index) => (
            <SwiperSlide key={`${image.src}-thumbnail-${index}`}>
              <Button
                type="button"
                variant="ghost"
                onClick={() => setActiveIndex(index)}
                aria-label={`Show image ${index + 1}`}
                aria-current={activeIndex === index ? "true" : undefined}
                className={`relative block aspect-square h-auto w-full rounded-md border p-0 ${
                  activeIndex === index ? "border-foreground" : "border-border"
                }`}
              >
                <Image
                  src={image.src}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 25vw, 96px"
                  className="object-cover"
                />
              </Button>
            </SwiperSlide>
          ))}
        </Swiper>
      )}

      <Lightbox
        open={lightboxOpen}
        close={() => setLightboxOpen(false)}
        index={activeIndex}
        slides={lightboxSlides}
      />
    </section>
  );
}
