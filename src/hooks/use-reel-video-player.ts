"use client";

import { useCallback, useEffect, useState } from "react";

export const REEL_VIDEO_PLAY_EVENT = "homelytastes:reel-video-play";
export const REEL_VIDEO_STOP_EVENT = "homelytastes:reel-video-stop";

interface ReelVideoLike {
  id: string;
}

export function useReelVideoPlayer<T extends ReelVideoLike>() {
  const [playingKey, setPlayingKey] = useState<string | null>(null);

  useEffect(() => {
    const handlePlay = (event: Event) => {
      const { key } = (event as CustomEvent<{ key: string }>).detail;
      setPlayingKey(key);
    };

    const handleStop = (event: Event) => {
      const { key } = (event as CustomEvent<{ key: string }>).detail;
      setPlayingKey((currentKey) => (currentKey === key ? null : currentKey));
    };

    window.addEventListener(REEL_VIDEO_PLAY_EVENT, handlePlay);
    window.addEventListener(REEL_VIDEO_STOP_EVENT, handleStop);

    return () => {
      window.removeEventListener(REEL_VIDEO_PLAY_EVENT, handlePlay);
      window.removeEventListener(REEL_VIDEO_STOP_EVENT, handleStop);
    };
  }, []);

  const play = useCallback((video: T, key = video.id) => {
    window.dispatchEvent(
      new CustomEvent<{ key: string }>(REEL_VIDEO_PLAY_EVENT, {
        detail: { key },
      })
    );
    setPlayingKey(key);
  }, []);

  const stop = useCallback((key?: string) => {
    if (key) {
      setPlayingKey((currentKey) => (currentKey === key ? null : currentKey));
      window.dispatchEvent(
        new CustomEvent<{ key: string }>(REEL_VIDEO_STOP_EVENT, {
          detail: { key },
        })
      );
      return;
    }

    setPlayingKey(null);
  }, []);

  return { playingId: playingKey, play, stop };
}
