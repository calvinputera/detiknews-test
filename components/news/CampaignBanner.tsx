"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRightIcon,
  CaretDownIcon,
  CaretUpIcon,
} from "@phosphor-icons/react";
import type { CampaignBannerData } from "@/types/news";
import { LazyImage } from "@/components/ui/LazyImage";

interface CampaignBannerProps {
  campaign: CampaignBannerData;
}

/**
 * Banner liputan khusus
 */
export function CampaignBanner({ campaign }: CampaignBannerProps) {
  const [expanded, setExpanded] = useState(true);

  return (
    <section aria-label={campaign.badgeTitle} className="relative mb-panel">
      <div className="bg-karhutla-gradient overflow-hidden rounded-feature p-compact md:p-card shadow-card">
        <div className="flex flex-col gap-compact md:flex-row md:items-center">
          {/* Lencana Kampanye Kiri */}
          <div className="flex shrink-0 items-center justify-between md:w-44 md:flex-col md:items-start md:justify-center md:px-2">
            <div>
              <p className="text-headline-md font-extrabold leading-tight tracking-tight text-ink-inverse">
                {campaign.badgeTitle}
              </p>
              <p className="text-micro font-medium text-ink-inverse/80">
                {campaign.badgeSubtitle}
              </p>
            </div>

            <Link
              href={`/berita/${campaign.slug}`}
              className="mt-0 inline-flex items-center gap-1.5 rounded-pill border border-ink-inverse/50 px-3 py-1 text-micro font-bold text-ink-inverse hover:bg-ink-inverse/15 transition-colors md:mt-compact"
            >
              <span>{campaign.ctaLabel}</span>
              <ArrowRightIcon size={12} weight="bold" />
            </Link>
          </div>

          {/* Kartu Berita Kampanye */}
          {expanded && (
            <Link
              href={`/berita/${campaign.slug}`}
              className="group flex flex-1 items-center gap-card rounded-card bg-campaign-card p-compact transition-shadow hover:shadow-card"
            >
              <div className="relative isolate h-16 w-24 shrink-0 overflow-hidden rounded-sm bg-surface-muted sm:h-20 sm:w-32">
                <LazyImage
                  src={campaign.imageSrc}
                  alt={campaign.title}
                  fill
                  sizes="256px"
                  className="object-cover group-hover:scale-105"
                />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="line-clamp-2 text-headline-sm font-bold text-brand-green group-hover:text-brand-primary-text transition-colors md:text-headline-md">
                  {campaign.title}
                </h3>
                <p className="mt-1 text-micro text-ink-muted">
                  {campaign.timeAgo}
                </p>
              </div>
            </Link>
          )}
        </div>
      </div>

      <div className="-mt-3 flex justify-center">
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="inline-flex items-center gap-1 rounded-pill bg-brand-accent px-card py-1 text-micro font-bold text-ink-inverse shadow-card hover:bg-brand-accent-hover transition-colors cursor-pointer"
        >
          <span>{expanded ? "Hide" : "Show"}</span>
          {expanded ? (
            <CaretUpIcon size={12} weight="bold" />
          ) : (
            <CaretDownIcon size={12} weight="bold" />
          )}
        </button>
      </div>
    </section>
  );
}
