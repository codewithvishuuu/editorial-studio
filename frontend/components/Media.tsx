"use client";

import { useEffect, useRef } from "react";
import { isVideo } from "@/lib/media";

type MediaProps = {
  src: string;
  alt?: string;
  className?: string;
  play?: boolean;
  eager?: boolean;
};

// Renders an image or a muted looping video and only plays video when asked,
// so off-screen / inactive previews don't burn decoders.
export default function Media({ src, alt = "", className = "", play = true, eager = false }: MediaProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    if (play) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [play, src]);

  if (isVideo(src)) {
    return (
      <video
        ref={videoRef}
        src={src}
        muted
        loop
        playsInline
        autoPlay={play}
        preload={eager ? "auto" : "metadata"}
        className={className}
        aria-label={alt || undefined}
      />
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      draggable={false}
      loading={eager ? "eager" : "lazy"}
      className={className}
    />
  );
}
