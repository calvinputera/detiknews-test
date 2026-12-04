"use client";

import { useEffect, useRef, useState } from "react";
import Image, { type ImageProps } from "next/image";

interface LazyImageProps extends ImageProps {
  disablePlaceholder?: boolean;
}

function LazyImageInner({
  className = "",
  preload = false,
  loading,
  decoding = "async",
  disablePlaceholder = false,
  onLoad,
  onError,
  alt,
  ...props
}: LazyImageProps) {
  const isImmediate = Boolean(preload || loading === "eager");
  const [loaded, setLoaded] = useState(isImmediate);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    if (isImmediate) return;
    const img = imgRef.current;
    if (!img || !img.complete || img.naturalWidth === 0) return;

    let active = true;
    const markLoaded = () => {
      if (active) setLoaded(true);
    };

    if (typeof img.decode === "function") {
      img
        .decode()
        .catch(() => {})
        .finally(markLoaded);
    } else {
      Promise.resolve().then(markLoaded);
    }

    return () => {
      active = false;
    };
  }, [isImmediate]);

  function handleLoad(event: React.SyntheticEvent<HTMLImageElement>) {
    const img = event.currentTarget;
    if (typeof img.decode === "function") {
      img
        .decode()
        .catch(() => {})
        .finally(() => setLoaded(true));
    } else {
      setLoaded(true);
    }
    onLoad?.(event);
  }

  function handleError(event: React.SyntheticEvent<HTMLImageElement>) {
    setLoaded(true);
    onError?.(event);
  }

  return (
    <>
      {!disablePlaceholder && !loaded && (
        <span
          aria-hidden="true"
          className="media-shimmer pointer-events-none absolute inset-0"
        />
      )}
      <Image
        {...props}
        ref={imgRef}
        alt={alt}
        preload={preload}
        loading={preload ? undefined : (loading ?? "lazy")}
        decoding={decoding}
        onLoad={handleLoad}
        onError={handleError}
        className={`${className} media-zoom ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
      />
    </>
  );
}

/**
 * Pembungkus next/image dengan lazy loading bawaan, shimmer placeholder,
 * dan decode gambar sebelum fade-in untuk mencegah glitch visual.
 */
export function LazyImage(props: LazyImageProps) {
  const resetKey = typeof props.src === "string" ? props.src : undefined;
  return <LazyImageInner key={resetKey} {...props} />;
}
