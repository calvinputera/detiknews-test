"use client";

import { useState } from "react";
import { EyeIcon, PlayIcon, XIcon } from "@phosphor-icons/react";
import type { LiveStreamData } from "@/types/news";
import { Badge } from "@/components/ui/Badge";
import { LazyVideo } from "@/components/ui/LazyVideo";

interface LiveStreamCardProps {
  live: LiveStreamData;
}

// Widget siaran langsung (LIVE/Streaming)
export function LiveStreamCard({ live }: LiveStreamCardProps) {
  const [dismissed, setDismissed] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  if (dismissed) return null;

  return (
    <section
      id="live-tv"
      aria-label={`Siaran Langsung ${live.programName}`}
      className="relative overflow-hidden rounded-feature bg-surface-live text-ink-inverse shadow-card"
    >
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Tutup banner siaran langsung"
        className="absolute top-2 right-2 z-10 flex h-6 w-6 items-center justify-center rounded-pill bg-scrim/70 text-ink-inverse hover:bg-scrim cursor-pointer"
      >
        <XIcon size={13} weight="bold" />
      </button>

      <div className="grid grid-cols-12 items-stretch">
        <button
          type="button"
          onClick={() => setIsPlaying((prev) => !prev)}
          aria-label={
            isPlaying ? "Jeda siaran langsung" : "Putar siaran langsung"
          }
          className="group relative isolate col-span-5 min-h-24 overflow-hidden bg-surface-live text-left cursor-pointer"
        >
          <LazyVideo
            src={live.videoSrc}
            poster={live.imageSrc}
            alt={live.title}
            sizes="320px"
            fill
            playing={isPlaying}
            posterClassName="object-cover group-hover:scale-105"
          />
          <div className="absolute inset-0 flex items-center justify-center bg-black/25">
            <span className="flex h-9 w-9 items-center justify-center rounded-pill bg-brand-danger/90 text-ink-inverse shadow-card">
              <PlayIcon size={16} weight="fill" />
            </span>
          </div>
          <div className="absolute inset-x-0 bottom-0 flex items-center gap-1 bg-black/65 px-2 py-1 text-micro">
            <span className="h-1.5 w-1.5 rounded-pill bg-brand-danger" />
            <span className="font-bold">LIVE</span>
            <EyeIcon size={11} className="ml-1 opacity-80" />
            <span className="truncate opacity-85">{live.viewersCount}</span>
          </div>
        </button>

        <div className="col-span-7 flex flex-col justify-center p-compact pr-8">
          <Badge tone="live" className="mb-1.5 w-fit">
            <span className="h-1.5 w-1.5 rounded-pill bg-ink-inverse" />
            <span>{isPlaying ? "MEMUTAR" : "LIVE"}</span>
          </Badge>
          <h3 className="line-clamp-2 text-caption font-bold leading-snug text-ink-inverse">
            {live.title}
          </h3>
          <p className="mt-1 text-micro text-ink-inverse/75">
            {isPlaying
              ? `Sedang menayangkan ${live.programName}`
              : `Program ${live.programName}`}
          </p>
        </div>
      </div>
    </section>
  );
}
