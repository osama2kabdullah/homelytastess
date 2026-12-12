"use client";

import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import { ProcessVideo } from "@/types/storefront";
import { ReelVideoCard } from "@/components/shared/reel-video-card";
import { useReelVideoPlayer } from "@/hooks/use-reel-video-player";

import "swiper/css";
import "swiper/css/pagination";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "../ui/button";

const REEL_GALLERY_ITEMS: ProcessVideo[] = [
  {
    id: "reel-01",
    duration: "৩:০২",
    thumbnail: "/videos/gallery-reels/thumbnails/reel-1.jpg",
    videoUrl: "/videos/gallery-reels/reel-1.mp4",
  },
  {
    id: "reel-02",
    duration: "১:৩২",
    thumbnail: "/videos/gallery-reels/thumbnails/reel-2.jpg",
    videoUrl: "/videos/gallery-reels/reel-2.mp4",
  },
  {
    id: "reel-03",
    duration: "২:৪৭",
    thumbnail: "/videos/gallery-reels/thumbnails/reel-3.jpg",
    videoUrl: "/videos/gallery-reels/reel-3.mp4",
  },
  {
    id: "reel-04",
    duration: "১:৩২",
    thumbnail: "/videos/gallery-reels/thumbnails/reel-4.jpg",
    videoUrl: "/videos/gallery-reels/reel-4.mp4",
  },
  {
    id: "reel-05",
    duration: "০:১৩",
    thumbnail: "/videos/gallery-reels/thumbnails/reel-5.jpg",
    videoUrl: "/videos/gallery-reels/reel-5.mp4",
  },
  {
    id: "reel-06",
    duration: "০:২২",
    thumbnail: "/videos/gallery-reels/thumbnails/reel-6.jpg",
    videoUrl: "/videos/gallery-reels/reel-6.mp4",
  },
  {
    id: "reel-07",
    duration: "০:১৮",
    thumbnail: "/videos/gallery-reels/thumbnails/reel-7.jpg",
    videoUrl: "/videos/gallery-reels/reel-7.mp4",
  },
  {
    id: "reel-08",
    duration: "০:২৪",
    thumbnail: "/videos/gallery-reels/thumbnails/reel-8.jpg",
    videoUrl: "/videos/gallery-reels/reel-8.mp4",
  },
  {
    id: "reel-09",
    duration: "০:২২",
    thumbnail: "/videos/gallery-reels/thumbnails/reel-9.jpg",
    videoUrl: "/videos/gallery-reels/reel-9.mp4",
  },
  {
    id: "reel-10",
    duration: "০:২২",
    thumbnail: "/videos/gallery-reels/thumbnails/reel-10.jpg",
    videoUrl: "/videos/gallery-reels/reel-10.mp4",
  },
  {
    id: "reel-11",
    duration: "০:২০",
    thumbnail: "/videos/gallery-reels/thumbnails/reel-11.jpg",
    videoUrl: "/videos/gallery-reels/reel-11.mp4",
  },
  {
    id: "reel-12",
    duration: "০:২০",
    thumbnail: "/videos/gallery-reels/thumbnails/reel-12.jpg",
    videoUrl: "/videos/gallery-reels/reel-12.mp4",
  },
  {
    id: "reel-13",
    duration: "১:৩১",
    thumbnail: "/videos/gallery-reels/thumbnails/reel-13.jpg",
    videoUrl: "/videos/gallery-reels/reel-13.mp4",
  },
  {
    id: "reel-14",
    duration: "০:২০",
    thumbnail: "/videos/gallery-reels/thumbnails/reel-14.jpg",
    videoUrl: "/videos/gallery-reels/reel-14.mp4",
  },
  {
    id: "reel-15",
    duration: "০:১৬",
    thumbnail: "/videos/gallery-reels/thumbnails/reel-15.jpg",
    videoUrl: "/videos/gallery-reels/reel-15.mp4",
  },
  {
    id: "reel-16",
    duration: "০:২৩",
    thumbnail: "/videos/gallery-reels/thumbnails/reel-16.jpg",
    videoUrl: "/videos/gallery-reels/reel-16.mp4",
  },
  {
    id: "reel-17",
    duration: "০:২৮",
    thumbnail: "/videos/gallery-reels/thumbnails/reel-17.jpg",
    videoUrl: "/videos/gallery-reels/reel-17.mp4",
  },
  {
    id: "reel-18",
    duration: "০:২৪",
    thumbnail: "/videos/gallery-reels/thumbnails/reel-18.jpg",
    videoUrl: "/videos/gallery-reels/reel-18.mp4",
  },
  {
    id: "reel-19",
    duration: "২:৩৫",
    thumbnail: "/videos/gallery-reels/thumbnails/reel-19.jpg",
    videoUrl: "/videos/gallery-reels/reel-19.mp4",
  },
  {
    id: "reel-20",
    duration: "০:০২",
    thumbnail: "/videos/gallery-reels/thumbnails/reel-20.jpg",
    videoUrl: "/videos/gallery-reels/reel-20.mp4",
  },
  {
    id: "reel-21",
    duration: "০:১৬",
    thumbnail: "/videos/gallery-reels/thumbnails/reel-21.jpg",
    videoUrl: "/videos/gallery-reels/reel-21.mp4",
  },
];

export function ReelsGallery() {
  const [expanded, setExpanded] = useState(false);
  const { playingId, play, stop } = useReelVideoPlayer<ProcessVideo>();

  useEffect(() => {
    const desktopMedia = window.matchMedia("(min-width: 1024px)");
    const handleBreakpointChange = () => stop();

    desktopMedia.addEventListener("change", handleBreakpointChange);
    return () => desktopMedia.removeEventListener("change", handleBreakpointChange);
  }, [stop]);

  const canExpandDesktop = REEL_GALLERY_ITEMS.length > 5;
  const canExpandMobile = REEL_GALLERY_ITEMS.length > 3;

  return (
    <>
      {/* Mobile & Tablet (< 1024px): Touch Slider with 1st + Half of 2nd Row Preview */}
      <div className="lg:hidden [&_.swiper-pagination-bullet-active]:bg-foreground [&_.swiper-pagination]:!static [&_.swiper-pagination]:mt-4">
        <div className="relative">
          <div
            className={
              !expanded && canExpandMobile
                ? "max-h-[450px] overflow-hidden"
                : ""
            }
          >
            <Swiper
              modules={[Pagination]}
              slidesPerView="auto"
              spaceBetween={12}
              pagination={{ clickable: true }}
              onSlideChange={() => stop()}
              breakpoints={{
                640: {
                  spaceBetween: 16,
                },
              }}
            >
              {REEL_GALLERY_ITEMS.map((reel) => (
                <SwiperSlide
                  key={reel.id}
                  className="!w-[220px] sm:!w-[220px]"
                >
                  <ReelVideoCard
                    video={reel}
                    playbackKey={`mobile-${reel.id}`}
                    isPlaying={playingId === `mobile-${reel.id}`}
                    onPlay={(item) => play(item, `mobile-${reel.id}`)}
                    sizes="220px"
                    className="bg-muted/40"
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          {!expanded && canExpandMobile && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background via-background/85 to-transparent"
            />
          )}
        </div>

        {canExpandMobile && (
          <div className="relative z-10 -mt-2 flex justify-center">
            {!expanded ? (
              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={() => setExpanded(true)}
                className="h-10 rounded-[8px] border-border bg-background px-5 text-sm font-medium text-foreground shadow-[0_14px_34px_rgba(0,0,0,0.14)] transition-colors duration-150 hover:bg-muted"
              >
                <span>আরও ভিডিও দেখুন</span>
                <ChevronDown className="ml-1.5 h-4 w-4" aria-hidden="true" />
              </Button>
            ) : (
              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={() => {
                  stop();
                  setExpanded(false);
                }}
                className="mt-4 h-10 rounded-[8px] border-border bg-background px-5 text-sm font-medium text-foreground shadow-[0_6px_16px_rgba(0,0,0,0.08)] transition-colors duration-150 hover:bg-muted"
              >
                <span>কম করে দেখুন</span>
                <ChevronUp className="ml-1.5 h-4 w-4" aria-hidden="true" />
              </Button>
            )}
          </div>
        )}
      </div>

      {/* Desktop (1024px+): Clean 5-Column Gallery Grid (No Slider) */}
      <div className="hidden lg:block">
        <div className="relative">
          <div
            className={`grid grid-cols-5 gap-5 ${
              !expanded && canExpandDesktop
                ? "max-h-[470px] overflow-hidden"
                : ""
            }`}
          >
            {REEL_GALLERY_ITEMS.map((reel) => (
              <ReelVideoCard
                key={reel.id}
                video={reel}
                playbackKey={`desktop-${reel.id}`}
                isPlaying={playingId === `desktop-${reel.id}`}
                onPlay={(item) => play(item, `desktop-${reel.id}`)}
                sizes="20vw"
                className="bg-muted/40"
              />
            ))}
          </div>

          {!expanded && canExpandDesktop && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background via-background/85 to-transparent"
            />
          )}
        </div>

        {canExpandDesktop && (
          <div className="relative z-10 -mt-3 flex justify-center">
            {!expanded ? (
              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={() => setExpanded(true)}
                className="h-11 rounded-[8px] border-border bg-background px-6 text-sm font-medium text-foreground shadow-[0_14px_34px_rgba(0,0,0,0.14)] transition-colors duration-150 hover:bg-muted"
              >
                <span>আরও ভিডিও দেখুন</span>
                <ChevronDown className="ml-1.5 h-4 w-4" aria-hidden="true" />
              </Button>
            ) : (
              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={() => {
                  stop();
                  setExpanded(false);
                }}
                className="mt-5 h-11 rounded-[8px] border-border bg-background px-6 text-sm font-medium text-foreground shadow-[0_6px_16px_rgba(0,0,0,0.08)] transition-colors duration-150 hover:bg-muted"
              >
                <span>কম করে দেখুন</span>
                <ChevronUp className="ml-1.5 h-4 w-4" aria-hidden="true" />
              </Button>
            )}
          </div>
        )}
      </div>
    </>
  );
}
