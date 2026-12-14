"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Keyboard, Thumbs } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import Lightbox, { type Slide } from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import { ChevronLeft, ChevronRight } from "lucide-react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/thumbs";
import "yet-another-react-lightbox/styles.css";

import { ProcessVideo } from "@/types/storefront";
import { toBanglaDigits } from "@/lib/format";
import { getFacebookEmbedUrl } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ReelVideoCard } from "@/components/shared/reel-video-card";

type CustomLightboxSlide = Slide & {
  isVideo?: boolean;
  embedUrl?: string;
};

type MediaItem =
  | {
      kind: "image";
      key: string;
      src: string;
      alt: string;
      slideIndex: number;
    }
  | {
      kind: "video";
      key: string;
      video: ProcessVideo;
      thumbSrc: string;
      slideIndex: number;
    };

interface ProductMediaGalleryProps {
  productName: string;
  images: string[];
  videos: ProcessVideo[];
  fallbackImage: string;
  playingVideoId: string | null;
  onToggleVideo: (videoId: string) => void;
}

function chunkItems<T>(arr: T[], size: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }
  return chunks;
}

export function ProductMediaGallery({
  productName,
  images,
  videos,
  fallbackImage,
  playingVideoId,
  onToggleVideo,
}: ProductMediaGalleryProps) {
  const [desktopIndex, setDesktopIndex] = useState(0);
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const mobileSingleSwiperRef = useRef<SwiperType | null>(null);
  const mobileGridSwiperRef = useRef<SwiperType | null>(null);
  const desktopSwiperRef = useRef<SwiperType | null>(null);

  const allMediaItems = useMemo<MediaItem[]>(() => {
    return [
      ...images.map((src, idx) => ({
        kind: "image" as const,
        key: `img-${src}-${idx}`,
        src,
        alt: `${productName} ছবি ${idx + 1}`,
        slideIndex: idx,
      })),
      ...videos.map((video, idx) => ({
        kind: "video" as const,
        key: `vid-${video.id}`,
        video,
        thumbSrc: video.thumbnail || fallbackImage,
        slideIndex: images.length + idx,
      })),
    ];
  }, [images, videos, productName, fallbackImage]);

  const lightboxSlides = useMemo<CustomLightboxSlide[]>(() => {
    const imgSlides: CustomLightboxSlide[] = images.map((src, idx) => ({
      src,
      alt: `${productName} ছবি ${idx + 1}`,
    }));

    const vidSlides: CustomLightboxSlide[] = videos.map((video) => ({
      src: video.thumbnail || fallbackImage,
      isVideo: true,
      embedUrl: getFacebookEmbedUrl(video.facebookUrl),
    }));

    return [...imgSlides, ...vidSlides];
  }, [images, videos, productName, fallbackImage]);

  const mobileGridPages = useMemo(
    () => chunkItems(allMediaItems, 4),
    [allMediaItems]
  );

  const safeDesktopIndex = Math.min(
    desktopIndex,
    Math.max(0, images.length - 1)
  );

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const renderMobileItem = (
    item: MediaItem,
    idx: number,
    singleMode = false
  ) => {
    if (item.kind === "image") {
      return (
        <button
          key={item.key}
          type="button"
          onClick={() => openLightbox(item.slideIndex)}
          aria-label={`${productName} ছবি ${toBanglaDigits(idx + 1)} বড় করে দেখুন`}
          className="group relative aspect-square w-full overflow-hidden rounded-[8px] border border-border bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Image
            src={item.src}
            alt={item.alt}
            fill
            priority={idx === 0}
            sizes={singleMode ? "100vw" : "50vw"}
            className="object-cover transition-transform duration-150 group-hover:scale-[1.03]"
          />
        </button>
      );
    }

    return (
      <div
        key={item.key}
        data-reel-player
        className={singleMode ? "mx-auto w-full max-w-[280px]" : "w-full"}
      >
        <ReelVideoCard
          video={item.video}
          isPlaying={playingVideoId === item.video.id}
          onPlay={(vid) => onToggleVideo(vid.id)}
          sizes={singleMode ? "280px" : "50vw"}
        />
      </div>
    );
  };

  const hasSingleMobileArrows = allMediaItems.length > 1;
  const hasGridMobileArrows = mobileGridPages.length > 1;

  return (
    <>
      {/* MOBILE GALLERY (< 1024px) */}
      <div className="lg:hidden">
        {allMediaItems.length <= 1 ? (
          <div className="relative">
            <Swiper
              modules={[Navigation, Pagination]}
              onSwiper={(swiper) => {
                mobileSingleSwiperRef.current = swiper;
              }}
              pagination={hasSingleMobileArrows ? { clickable: true } : false}
              spaceBetween={10}
              slidesPerView={1}
              noSwipingSelector="iframe, [data-reel-player] button"
              onSlideChange={() => {
                if (playingVideoId) onToggleVideo(playingVideoId);
              }}
              className={`w-full ${hasSingleMobileArrows ? "pb-7" : ""}`}
            >
              {allMediaItems.map((item, idx) => (
                <SwiperSlide key={item.key}>
                  {renderMobileItem(item, idx, true)}
                </SwiperSlide>
              ))}
            </Swiper>

            {hasSingleMobileArrows && (
              <>
                <Button
                  type="button"
                  variant="outline"
                  size="icon-sm"
                  onClick={() => mobileSingleSwiperRef.current?.slidePrev()}
                  aria-label="আগের ছবি"
                  className="absolute left-2 top-1/2 z-10 h-8 w-8 -translate-y-1/2 rounded-full bg-background/90 shadow-sm backdrop-blur-xs"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  size="icon-sm"
                  onClick={() => mobileSingleSwiperRef.current?.slideNext()}
                  aria-label="পরের ছবি"
                  className="absolute right-2 top-1/2 z-10 h-8 w-8 -translate-y-1/2 rounded-full bg-background/90 shadow-sm backdrop-blur-xs"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </>
            )}
          </div>
        ) : (
          <div className="relative">
            <Swiper
              modules={[Navigation, Pagination]}
              onSwiper={(swiper) => {
                mobileGridSwiperRef.current = swiper;
              }}
              pagination={{ clickable: true }}
              spaceBetween={12}
              slidesPerView={1}
              noSwipingSelector="iframe, [data-reel-player] button"
              onSlideChange={() => {
                if (playingVideoId) onToggleVideo(playingVideoId);
              }}
              className="w-full pb-7"
            >
              {mobileGridPages.map((pageItems, pageIdx) => (
                <SwiperSlide key={`mobile-page-${pageIdx}`}>
                  <div className="grid grid-cols-2 items-start gap-2.5">
                    {pageItems.map((item, itemIdx) =>
                      renderMobileItem(item, pageIdx * 4 + itemIdx, false)
                    )}
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            {hasGridMobileArrows && (
              <>
                <Button
                  type="button"
                  variant="outline"
                  size="icon-sm"
                  onClick={() => mobileGridSwiperRef.current?.slidePrev()}
                  aria-label="আগের পেজ"
                  className="absolute left-2 top-1/2 z-10 h-8 w-8 -translate-y-1/2 rounded-full bg-background/90 shadow-sm backdrop-blur-xs"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  size="icon-sm"
                  onClick={() => mobileGridSwiperRef.current?.slideNext()}
                  aria-label="পরের পেজ"
                  className="absolute right-2 top-1/2 z-10 h-8 w-8 -translate-y-1/2 rounded-full bg-background/90 shadow-sm backdrop-blur-xs"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </>
            )}
          </div>
        )}
      </div>

      {/* DESKTOP GALLERY (>= 1024px) */}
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
                  onClick={() => desktopSwiperRef.current?.slideToLoop(idx)}
                  aria-label={`${productName} থাম্বনেইল ${toBanglaDigits(idx + 1)}`}
                  className={`relative aspect-square h-full w-full overflow-hidden rounded-[8px] border bg-muted transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    safeDesktopIndex === idx
                      ? "border-foreground ring-1 ring-foreground"
                      : "border-border opacity-75 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={src}
                    alt={`${productName} থাম্বনেইল ${idx + 1}`}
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
              desktopSwiperRef.current = swiper;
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
                  onClick={() => openLightbox(idx)}
                  aria-label={`${productName} জুম করে দেখুন`}
                  className="relative block h-full w-full cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Image
                    src={src}
                    alt={`${productName} ছবি ${idx + 1}`}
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
                onClick={() => desktopSwiperRef.current?.slidePrev()}
                aria-label="আগের ছবি"
                className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-background/90 backdrop-blur-xs"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </Button>

              <Button
                type="button"
                variant="outline"
                size="icon-sm"
                onClick={() => desktopSwiperRef.current?.slideNext()}
                aria-label="পরের ছবি"
                className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-background/90 backdrop-blur-xs"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </>
          )}
        </div>
      </div>

      {/* LIGHTBOX (Images + Videos) */}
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
            const customSlide = slide as CustomLightboxSlide;
            if (customSlide.isVideo && customSlide.embedUrl) {
              return (
                <div className="flex h-full w-full items-center justify-center px-3">
                  <div className="aspect-[9/16] max-h-[82vh] w-full max-w-[420px] overflow-hidden rounded-[10px] bg-black shadow-lg">
                    <iframe
                      src={customSlide.embedUrl}
                      title={`${productName} ভিডিও`}
                      scrolling="no"
                      frameBorder={0}
                      allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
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
    </>
  );
}
