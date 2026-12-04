import Image from "next/image";
import { PlayIcon } from "@phosphor-icons/react/dist/ssr";

type ThumbnailRatio = "16/9" | "16/10" | "4/3" | "3/4" | "square";

interface ThumbnailProps {
  src: string;
  alt: string;
  ratio?: ThumbnailRatio;
  sizes?: string;
  preload?: boolean;
  isVideo?: boolean;
  duration?: string;
  className?: string;
}

const RATIO_CLASSES: Record<ThumbnailRatio, string> = {
  "16/9": "aspect-video",
  "16/10": "aspect-card",
  "4/3": "aspect-photo",
  "3/4": "aspect-portrait",
  square: "aspect-square",
};

export function Thumbnail({
  src,
  alt,
  ratio = "16/10",
  sizes = "(max-width: 768px) 100vw, 480px",
  preload = false,
  isVideo = false,
  duration,
  className = "",
}: ThumbnailProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-card bg-surface-muted ${RATIO_CLASSES[ratio]} ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        preload={preload}
        className="object-cover transition-transform duration-300 group-hover:scale-105"
      />
      {isVideo && (
        <span
          aria-hidden="true"
          className="absolute top-2 right-2 flex h-7 w-7 items-center justify-center rounded-pill bg-scrim/70 text-ink-inverse backdrop-blur-xs"
        >
          <PlayIcon size={14} weight="fill" />
        </span>
      )}
      {duration && (
        <span className="absolute right-2 bottom-2 rounded-sm bg-scrim/80 px-1.5 py-0.5 text-micro font-semibold text-ink-inverse">
          {duration}
        </span>
      )}
    </div>
  );
}
