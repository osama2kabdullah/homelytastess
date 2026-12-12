"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { Play } from "lucide-react";

import { cn } from "@/lib/utils";
import { ProcessVideo } from "@/types/storefront";
import { Badge } from "@/components/ui/badge";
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
  const videoRef = useRef<HTMLVideoElement>(null);
  const activeKey = playbackKey ?? video.id;

  useEffect(() => {
    const handleOtherVideoPlay = (event: Event) => {
      const { key } = (event as CustomEvent<{ key: string }>).detail;

      if (key !== activeKey) {
        videoRef.current?.pause();
      }
    };

    window.addEventListener(REEL_VIDEO_PLAY_EVENT, handleOtherVideoPlay);
    return () => window.removeEventListener(REEL_VIDEO_PLAY_EVENT, handleOtherVideoPlay);
  }, [activeKey]);

  useEffect(() => {
    if (!isPlaying) {
      videoRef.current?.pause();
    }
  }, [isPlaying]);

  useEffect(() => {
    const video = videoRef.current;
    return () => video?.pause();
  }, []);

  const activateVideo = () => {
    window.dispatchEvent(
      new CustomEvent<{ key: string }>(REEL_VIDEO_PLAY_EVENT, {
        detail: { key: activeKey },
      })
    );
  };

  const deactivateVideo = () => {
    window.dispatchEvent(
      new CustomEvent<{ key: string }>(REEL_VIDEO_STOP_EVENT, {
        detail: { key: activeKey },
      })
    );
  };

  return (
    <Card size="sm" className={cn("gap-0 rounded-lg py-0", className)}>
      <CardContent className="relative aspect-[9/16] w-full p-0 bg-neutral-900">
        {isPlaying ? (
          <video
            ref={videoRef}
            src={video.videoUrl}
            poster={video.thumbnail}
            controls
            autoPlay
            onPlay={activateVideo}
            onPause={deactivateVideo}
            onEnded={deactivateVideo}
            playsInline
            preload="none"
            className="h-full w-full object-cover"
          />
        ) : (
          <Button
            type="button"
            variant="ghost"
            onClick={() => onPlay?.(video)}
            aria-label="ভিডিও দেখুন"
            className="group relative h-full w-full rounded-none p-0 text-left hover:bg-transparent"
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
                <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
              </span>
            </span>

            <Badge
              variant="secondary"
              className="absolute right-2.5 bottom-2.5 border-transparent bg-black/75 text-white tabular-nums"
            >
              {video.duration}
            </Badge>
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
