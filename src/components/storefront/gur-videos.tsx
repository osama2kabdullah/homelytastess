"use client";

import { ProcessVideo } from "@/types/storefront";
import { ReelVideoCard } from "@/components/shared/reel-video-card";
import { useReelVideoPlayer } from "@/hooks/use-reel-video-player";

const GUR_PROCESS_VIDEOS: ProcessVideo[] = [
  {
    id: "sap-collection",
    thumbnail: "/images/thumb-vid-1.png",
    facebookUrl: "https://www.facebook.com/reel/123456789012345",
  },
  {
    id: "boiling-sap",
    thumbnail: "/images/thumb-vid-2.png",
    facebookUrl: "https://www.facebook.com/reel/234567890123456",
  },
  {
    id: "patali-making",
    thumbnail: "/images/thumb-vid-3.png",
    facebookUrl: "https://www.facebook.com/reel/345678901234567",
  },
];

export function GurVideos() {
  const { playingId, play } = useReelVideoPlayer<ProcessVideo>();

  return (
    <div className="mb-8 sm:mb-10">
      <div className="mx-auto flex max-w-[720px] gap-3 overflow-x-auto pb-2 sm:grid sm:grid-cols-3 sm:gap-4 sm:overflow-visible sm:pb-0 lg:gap-6">
        {GUR_PROCESS_VIDEOS.map((video) => (
          <ReelVideoCard
            key={video.id}
            video={video}
            isPlaying={playingId === video.id}
            onPlay={(item) => play(item)}
            sizes="(max-width: 640px) 220px, 33vw"
            className="w-[220px] shrink-0 bg-muted/40 sm:w-auto"
          />
        ))}
      </div>
    </div>
  );
}
