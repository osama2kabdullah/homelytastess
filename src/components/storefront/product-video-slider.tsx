"use client";

import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { ChevronLeft, ChevronRight } from "lucide-react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { ProcessVideo } from "@/types/storefront";
import { Button } from "@/components/ui/button";
import { ReelVideoCard } from "@/components/shared/reel-video-card";

interface ProductVideoSliderProps {
  videos: ProcessVideo[];
  playingVideoId: string | null;
  onToggleVideo: (videoId: string) => void;
}

export function ProductVideoSlider({
  videos,
  playingVideoId,
  onToggleVideo,
}: ProductVideoSliderProps) {
  const swiperRef = useRef<SwiperType | null>(null);
  const [paginationEl, setPaginationEl] = useState<HTMLDivElement | null>(null);

  if (videos.length === 0) return null;

  const hasMoreVideos = videos.length > 2;

  return (
    <div className="hidden space-y-3 pt-2 lg:block">
      <div className="flex gap-3 items-center">
        <h2 className="text-sm font-bold text-foreground sm:text-base">
          ভিডিওতে দেখুন
        </h2>
        {hasMoreVideos && (
          <>
            <Button
              type="button"
              variant="outline"
              size="icon-sm"
              onClick={() => swiperRef.current?.slidePrev()}
              aria-label="আগের ভিডিও"
              className="h-8 w-8 rounded-full bg-background/90 shadow-sm backdrop-blur-xs"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </Button>

            <Button
              type="button"
              variant="outline"
              size="icon-sm"
              onClick={() => swiperRef.current?.slideNext()}
              aria-label="পরের ভিডিও"
              className="h-8 w-8 rounded-full bg-background/90 shadow-sm backdrop-blur-xs"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </>
        )}
      </div>

      <div className="relative">
        <Swiper
          modules={[Navigation, Pagination]}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          slidesPerView={hasMoreVideos ? 2.25 : videos.length}
          spaceBetween={12}
          simulateTouch={true}
          preventClicks={true}
          preventClicksPropagation={true}
          threshold={5}
          pagination={
            hasMoreVideos
              ? {
                  el: paginationEl,
                  clickable: true,
                }
              : false
          }
          onSlideChange={() => {
            if (playingVideoId) onToggleVideo(playingVideoId);
          }}
          className="w-full cursor-grab active:cursor-grabbing"
        >
          {videos.map((video) => (
            <SwiperSlide key={video.id} className="select-none">
              <ReelVideoCard
                video={video}
                isPlaying={playingVideoId === video.id}
                onPlay={(vid) => onToggleVideo(vid.id)}
                sizes="22vw"
              />
            </SwiperSlide>
          ))}
        </Swiper>

        {hasMoreVideos && (
          <div
            ref={setPaginationEl}
            className="mt-3 flex items-center justify-center [&>.swiper-pagination-bullet]:mx-1"
          />
        )}
      </div>
    </div>
  );
}
