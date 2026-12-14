"use client";

import { useEffect, useMemo } from "react";
import Image from "next/image";
import { Play } from "lucide-react";

import { cn, getFacebookEmbedUrl } from "@/lib/utils";
import { ProcessVideo } from "@/types/storefront";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  REEL_VIDEO_PLAY_EVENT,
  REEL_VIDEO_STOP_EVENT,
} from "@/hooks/use-reel-video-player";

interface ReelVideoCardProps {
  video: ProcessVideo;
  isPlaying?: boolean;
  onPlay?: (video: ProcessVideo) => void;
  showTitle?: boolean;
  playbackKey?: string;
  sizes?: string;
  className?: string;
}

export function ReelVideoCard({
  video,
  isPlaying = false,
  onPlay,
  playbackKey,
  sizes = "(max-width: 640px) 220px, 25vw",
  className,
}: ReelVideoCardProps) {
  const activeKey = playbackKey ?? video.id;
  const embedSrc = useMemo(
    () => getFacebookEmbedUrl(video.facebookUrl),
    [video.facebookUrl]
  );

  useEffect(() => {
    if (!isPlaying) return;

    window.dispatchEvent(
      new CustomEvent<{ key: string }>(REEL_VIDEO_PLAY_EVENT, {
        detail: { key: activeKey },
      })
    );

    return () => {
      window.dispatchEvent(
        new CustomEvent<{ key: string }>(REEL_VIDEO_STOP_EVENT, {
          detail: { key: activeKey },
        })
      );
    };
  }, [isPlaying, activeKey]);

  return (
    <Card
      size="sm"
      className={cn(
        "!block w-full min-w-0 gap-0 overflow-hidden rounded-lg p-0",
        className
      )}
    >
      <CardContent className="relative block aspect-[9/16] w-full overflow-hidden bg-neutral-950 p-0">
        {isPlaying && embedSrc ? (
          <iframe
            src={embedSrc}
            title="Facebook Reel"
            scrolling="no"
            frameBorder={0}
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
            allowFullScreen
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              width: "100%",
              height: "100%",
              maxWidth: "none",
            }}
            className="border-0"
          />
        ) : (
          <Button
            type="button"
            variant="ghost"
            onClick={(e) => {
              e.stopPropagation();
              onPlay?.(video);
            }}
            aria-label="ভিডিও দেখুন"
            className="group relative block h-full w-full rounded-none p-0 text-left hover:bg-transparent"
          >
            <Image
              src={video.thumbnail}
              alt="ভিডিও থাম্বনেইল"
              fill
              sizes={sizes}
              className="object-cover opacity-90 transition-transform duration-150 group-hover:scale-[1.02]"
            />

            <span className="absolute inset-0 flex items-center justify-center bg-black/20">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-background/95 text-foreground shadow-sm transition-transform duration-150 group-hover:scale-105">
                <Play
                  className="ml-0.5 h-5 w-5 fill-current"
                  aria-hidden="true"
                />
              </span>
            </span>
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
