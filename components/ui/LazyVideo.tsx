"use client";

import { useEffect, useRef, useState } from "react";
import { LazyImage } from "./LazyImage";

interface LazyVideoProps {
  src?: string;
  poster: string;
  alt: string;
  sizes?: string;
  fill?: boolean;
  playing?: boolean;
  muted?: boolean;
  loop?: boolean;
  playsInline?: boolean;
  controls?: boolean;
  className?: string;
  posterClassName?: string;
}

export function LazyVideo({
  src,
  poster,
  alt,
  sizes = "320px",
  fill = false,
  playing = false,
  muted = true,
  loop = false,
  playsInline = true,
  controls = false,
  className = "",
  posterClassName = "object-cover",
}: LazyVideoProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [inView, setInView] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    if (!src) return;
    const node = containerRef.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      Promise.resolve().then(() => setInView(true));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [src]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !src || !inView) return;

    if (playing) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [playing, src, inView]);

  const wrapperPositionClass = fill
    ? "absolute inset-0 overflow-hidden"
    : "relative aspect-video w-full overflow-hidden";

  return (
    <div ref={containerRef} className={`${wrapperPositionClass} ${className}`}>
      <LazyImage
        src={poster}
        alt={alt}
        fill
        sizes={sizes}
        className={posterClassName}
      />

      {src && inView && (
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          preload="metadata"
          muted={muted}
          loop={loop}
          playsInline={playsInline}
          controls={controls}
          onCanPlay={() => setVideoReady(true)}
          onLoadedData={() => setVideoReady(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ease-out ${
            videoReady ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        />
      )}
    </div>
  );
}
