"use client";

import { useEffect, useRef } from "react";

type WorkVideoProps = {
  src: string;
  poster: string;
  label: string;
  width: number;
  height: number;
  className: string;
};

export function WorkVideo({
  src,
  poster,
  label,
  width,
  height,
  className,
}: WorkVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      if (motionQuery.matches) video.pause();
      else void video.play().catch(() => {});
    };

    sync();
    motionQuery.addEventListener("change", sync);
    return () => motionQuery.removeEventListener("change", sync);
  }, []);

  return (
    <video
      ref={videoRef}
      src={src}
      poster={poster}
      width={width}
      height={height}
      className={className}
      aria-label={label}
      muted
      loop
      playsInline
      preload="metadata"
    />
  );
}
