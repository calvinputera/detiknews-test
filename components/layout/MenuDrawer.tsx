"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import {
  AirplaneTiltIcon,
  CarIcon,
  CpuIcon,
  CurrencyDollarIcon,
  FireIcon,
  ForkKnifeIcon,
  GlobeIcon,
  HeartbeatIcon,
  ListIcon,
  NewspaperIcon,
  PencilSimpleIcon,
  SoccerBallIcon,
  SparkleIcon,
  TelevisionSimpleIcon,
  VideoCameraIcon,
  XIcon,
} from "@phosphor-icons/react";
import type { NavChannel } from "@/types/news";
import { useOverlayLock } from "@/lib/useOverlayLock";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

interface MenuDrawerProps {
  channels: NavChannel[];
  regionalChannels: NavChannel[];
  services: NavChannel[];
}

const DRAWER_ANIMATION_MS = 300;

function getChannelIcon(slug: string) {
  switch (slug) {
    case "detiknews":
      return <NewspaperIcon size={14} weight="fill" />;
    case "detikfinance":
      return <CurrencyDollarIcon size={14} weight="fill" />;
    case "detikinet":
      return <CpuIcon size={14} weight="fill" />;
    case "detikhot":
    case "wolipop":
      return <SparkleIcon size={14} weight="fill" />;
    case "detiksport":
      return <SoccerBallIcon size={14} weight="fill" />;
    case "detikoto":
      return <CarIcon size={14} weight="fill" />;
    case "detiktravel":
      return <AirplaneTiltIcon size={14} weight="fill" />;
    case "detikfood":
      return <ForkKnifeIcon size={14} weight="fill" />;
    case "detikhealth":
      return <HeartbeatIcon size={14} weight="fill" />;
    case "20detik":
      return <VideoCameraIcon size={14} weight="fill" />;
    default:
      return <GlobeIcon size={14} weight="fill" />;
  }
}

export function MenuDrawer({
  channels,
  regionalChannels,
  services,
}: MenuDrawerProps) {
  const [isMounted, setIsMounted] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const closeTimerRef = useRef<number | null>(null);

  const openDrawer = useCallback(() => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setIsMounted(true);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setIsVisible(true);
      });
    });
  }, []);

  const closeDrawer = useCallback(() => {
    setIsVisible(false);
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = window.setTimeout(() => {
      setIsMounted(false);
      closeTimerRef.current = null;
    }, DRAWER_ANIMATION_MS);
  }, []);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  useOverlayLock(isMounted, closeDrawer);

  return (
    <>
      <button
        type="button"
        onClick={() => (isVisible ? closeDrawer() : openDrawer())}
        aria-expanded={isVisible}
        aria-label={isVisible ? "Tutup menu navigasi" : "Buka menu navigasi"}
        className="inline-flex items-center gap-2 text-caption font-bold tracking-wide text-ink-primary hover:text-brand-primary-text transition-colors cursor-pointer"
      >
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-pill bg-brand-primary text-ink-inverse md:h-7 md:w-7">
          {isVisible ? (
            <XIcon size={16} weight="bold" />
          ) : (
            <ListIcon size={16} weight="bold" />
          )}
        </span>
        <span className="hidden md:inline">{isVisible ? "Tutup" : "MENU"}</span>
      </button>

      {isMounted &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex"
            role="dialog"
            aria-modal="true"
            aria-label="Menu Navigasi detikcom"
          >
            <div
              onClick={closeDrawer}
              className={`fixed inset-0 bg-scrim/60 backdrop-blur-sm touch-none transition-opacity duration-300 ease-out ${
                isVisible ? "opacity-100" : "opacity-0"
              }`}
            />

            <aside
              className={`relative z-10 flex h-full w-drawer max-w-full flex-col overflow-y-auto overscroll-contain border-r border-line bg-surface shadow-drawer transition-transform duration-300 ease-out ${
                isVisible ? "translate-x-0" : "-translate-x-full"
              }`}
            >
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-surface px-card py-compact">
                <div onClick={closeDrawer}>
                  <BrandLogo size="md" />
                </div>
                <div className="flex items-center gap-2">
                  <ThemeToggle compact />
                  <button
                    type="button"
                    onClick={closeDrawer}
                    aria-label="Tutup menu"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-pill bg-surface-muted text-ink-primary hover:bg-line cursor-pointer"
                  >
                    <XIcon size={16} weight="bold" />
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-panel p-card">
                <div className="grid grid-cols-2 gap-compact">
                  <Link
                    href="/#terpopuler"
                    onClick={closeDrawer}
                    className="flex items-center gap-2 rounded-card bg-surface-subtle px-compact py-2 text-caption font-semibold text-ink-primary hover:bg-brand-primary-tint hover:text-brand-primary-text transition-colors"
                  >
                    <span className="flex h-6 w-6 items-center justify-center rounded-pill bg-brand-accent text-ink-inverse">
                      <FireIcon size={13} weight="fill" />
                    </span>
                    <span>Terpopuler</span>
                  </Link>
                  <Link
                    href="/#live-tv"
                    onClick={closeDrawer}
                    className="flex items-center gap-2 rounded-card bg-surface-subtle px-compact py-2 text-caption font-semibold text-ink-primary hover:bg-brand-primary-tint hover:text-brand-primary-text transition-colors"
                  >
                    <span className="flex h-6 w-6 items-center justify-center rounded-pill bg-brand-danger text-ink-inverse">
                      <TelevisionSimpleIcon size={13} weight="fill" />
                    </span>
                    <span>Live TV</span>
                  </Link>
                  <Link
                    href="/#indeks"
                    onClick={closeDrawer}
                    className="col-span-2 flex items-center gap-2 rounded-card bg-surface-subtle px-compact py-2 text-caption font-semibold text-ink-primary hover:bg-brand-primary-tint hover:text-brand-primary-text transition-colors"
                  >
                    <span className="flex h-6 w-6 items-center justify-center rounded-pill bg-brand-primary text-ink-inverse">
                      <PencilSimpleIcon size={13} weight="fill" />
                    </span>
                    <span>Indeks & Kirim Tulisan</span>
                  </Link>
                </div>

                <section aria-label="Kategori Berita">
                  <h3 className="mb-compact border-b border-line pb-1.5 text-caption font-bold text-ink-muted">
                    Kategori Berita
                  </h3>
                  <ul className="grid grid-cols-2 gap-y-2.5 gap-x-compact">
                    {channels.map((channel) => (
                      <li key={channel.slug}>
                        <Link
                          href={channel.href}
                          onClick={closeDrawer}
                          className="flex items-center gap-2 text-caption font-medium text-ink-primary hover:text-brand-primary-text transition-colors"
                        >
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-pill bg-brand-primary-tint text-brand-primary-text">
                            {getChannelIcon(channel.slug)}
                          </span>
                          <span className="truncate">{channel.label}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>

                <section aria-label="Kanal Daerah">
                  <h3 className="mb-compact border-b border-line pb-1.5 text-caption font-bold text-ink-muted">
                    Daerah
                  </h3>
                  <ul className="grid grid-cols-2 gap-y-2.5 gap-x-compact">
                    {regionalChannels.map((region) => (
                      <li key={region.slug}>
                        <Link
                          href={region.href}
                          onClick={closeDrawer}
                          className="flex items-center gap-2 text-caption font-medium text-ink-secondary hover:text-brand-primary-text transition-colors"
                        >
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-pill bg-brand-accent-tint text-brand-accent">
                            <GlobeIcon size={12} weight="bold" />
                          </span>
                          <span className="truncate">{region.label}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>

                <section aria-label="Layanan detiknetwork">
                  <h3 className="mb-compact border-b border-line pb-1.5 text-caption font-bold text-ink-muted">
                    Layanan
                  </h3>
                  <ul className="grid grid-cols-2 gap-y-2 gap-x-compact">
                    {services.map((service) => (
                      <li key={service.slug}>
                        <Link
                          href={service.href}
                          onClick={closeDrawer}
                          className="block truncate text-micro font-medium text-ink-muted hover:text-brand-primary-text transition-colors"
                        >
                          {service.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>
            </aside>
          </div>,
          document.body,
        )}
    </>
  );
}
