"use client";

import { useCallback, useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import {
  ClockCounterClockwiseIcon,
  FireIcon,
  MagnifyingGlassIcon,
  MegaphoneIcon,
  TrendUpIcon,
  XIcon,
} from "@phosphor-icons/react";
import type { SearchTrendItem } from "@/types/news";
import { useOverlayLock } from "@/lib/useOverlayLock";

interface SearchBoxProps {
  trends: SearchTrendItem[];
}

const RECENT_SEARCH_KEY = "detiknews-recent-searches";

function readRecentSearches(): string[] {
  try {
    const stored = localStorage.getItem(RECENT_SEARCH_KEY);
    return stored ? (JSON.parse(stored) as string[]) : [];
  } catch {
    return [];
  }
}

// Bilah pencarian berita beserta panel overlay pencarian populer (Trending & Promoted)
export function SearchBox({ trends }: SearchBoxProps) {
  const router = useRouter();

  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);

  const closeSearch = useCallback(() => {
    setIsOpen(false);
  }, []);

  useOverlayLock(isOpen, closeSearch);

  function openSearchDropdown() {
    setRecentSearches(readRecentSearches());
    setIsOpen(true);
  }

  function saveSearchTerm(term: string) {
    const clean = term.trim();
    if (!clean) return;
    const updated = [
      clean,
      ...recentSearches.filter((item) => item !== clean),
    ].slice(0, 5);
    setRecentSearches(updated);
    try {
      localStorage.setItem(RECENT_SEARCH_KEY, JSON.stringify(updated));
    } catch {
      // Abaikan jika penyimpanan gagal
    }
  }

  function submitSearch(term: string) {
    const clean = term.trim();
    setIsOpen(false);
    if (!clean) {
      router.push("/");
      return;
    }
    saveSearchTerm(clean);
    router.push(`/?q=${encodeURIComponent(clean)}`);
  }

  function handleFormSubmit(event: React.FormEvent) {
    event.preventDefault();
    submitSearch(query);
  }

  const trendingItems = trends.filter((item) => item.type === "trending");
  const promotedItems = trends.filter((item) => item.type === "promoted");

  return (
    <div className="relative flex items-center">
      {/* Trigger icon untuk layar mobile */}
      <button
        type="button"
        onClick={() => (isOpen ? closeSearch() : openSearchDropdown())}
        aria-label="Cari berita"
        className="inline-flex h-9 w-9 items-center justify-center rounded-pill text-ink-primary hover:bg-surface-muted md:hidden cursor-pointer"
      >
        <MagnifyingGlassIcon size={20} weight="bold" />
      </button>

      {/* Input pencarian desktop */}
      <div
        onClick={openSearchDropdown}
        className="hidden md:flex w-dropdown-w max-w-md items-center rounded-pill border border-line bg-surface p-1 pl-4 cursor-text hover:border-brand-primary transition-colors"
      >
        <input
          type="search"
          readOnly
          value={query}
          onFocus={openSearchDropdown}
          placeholder="Cari Berita"
          aria-label="Cari Berita"
          className="w-full bg-transparent text-caption text-ink-primary placeholder:text-ink-muted focus:outline-none cursor-text"
        />
        <button
          type="button"
          onClick={openSearchDropdown}
          aria-label="Buka pencarian"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-pill bg-brand-primary text-ink-inverse hover:bg-brand-navy transition-colors cursor-pointer"
        >
          <MagnifyingGlassIcon size={15} weight="bold" />
        </button>
      </div>

      {/* Overlay Pencarian*/}
      {isOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex flex-col items-center px-compact pt-compact md:pt-2"
            role="dialog"
            aria-modal="true"
            aria-label="Pencarian Berita"
          >
            <div
              onClick={closeSearch}
              className="fixed inset-0 bg-scrim/60 backdrop-blur-sm touch-none"
            />

            <div className="relative z-10 w-full max-w-dropdown-w">
              {/* Bar input aktif di atas backdrop blur */}
              <form
                onSubmit={handleFormSubmit}
                className="flex items-center gap-2"
                role="search"
              >
                <div className="flex flex-1 items-center rounded-pill border border-brand-primary bg-surface p-1 pl-4 shadow-dropdown">
                  <input
                    type="search"
                    autoFocus
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Cari Berita"
                    aria-label="Cari Berita"
                    className="w-full bg-transparent text-caption text-ink-primary placeholder:text-ink-muted focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Mulai pencarian"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-pill bg-brand-primary text-ink-inverse hover:bg-brand-navy transition-colors cursor-pointer"
                  >
                    <MagnifyingGlassIcon size={15} weight="bold" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={closeSearch}
                  aria-label="Tutup pencarian"
                  className="inline-flex h-10 items-center justify-center rounded-pill bg-surface-elevated px-3 text-caption font-semibold text-ink-primary shadow-card hover:bg-surface-muted cursor-pointer"
                >
                  <span className="hidden md:inline">Batal</span>
                  <XIcon size={16} weight="bold" className="md:hidden" />
                </button>
              </form>

              {/* Hasil trending & riwayat pencarian */}
              <div className="max-h-overlay mt-2 overflow-y-auto overscroll-contain rounded-feature border border-line bg-surface-elevated p-card shadow-dropdown">
                <div className="flex flex-col gap-card">
                  <section>
                    <h4 className="mb-2 flex items-center gap-1.5 text-caption font-bold text-ink-primary">
                      <span>Yang sedang ramai dicari</span>
                      <FireIcon
                        size={15}
                        weight="fill"
                        className="text-brand-accent"
                      />
                    </h4>
                    <ul className="flex flex-col gap-1.5">
                      {trendingItems.map((item) => (
                        <li key={item.query}>
                          <button
                            type="button"
                            onClick={() => {
                              setQuery(item.query);
                              submitSearch(item.query);
                            }}
                            className="flex w-full items-center justify-between rounded-card px-2 py-1.5 text-left text-caption hover:bg-surface-muted transition-colors cursor-pointer"
                          >
                            <span className="flex items-center gap-2">
                              <span className="font-bold text-ink-primary">
                                #{item.rank}
                              </span>
                              <span className="text-ink-secondary">
                                {item.query}
                              </span>
                            </span>
                            {item.isTrending && (
                              <TrendUpIcon
                                size={15}
                                weight="bold"
                                className="text-brand-danger"
                              />
                            )}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section className="border-t border-line pt-compact">
                    <h4 className="mb-2 flex items-center gap-1.5 text-caption font-bold text-ink-primary">
                      <span>Promoted</span>
                      <MegaphoneIcon
                        size={15}
                        weight="fill"
                        className="text-brand-accent"
                      />
                    </h4>
                    <ul className="flex flex-col gap-1">
                      {promotedItems.map((item) => (
                        <li key={item.query}>
                          <button
                            type="button"
                            onClick={() => {
                              setQuery(item.query);
                              submitSearch(item.query);
                            }}
                            className="flex w-full items-center gap-2 rounded-card px-2 py-1 text-left text-caption text-ink-secondary hover:bg-surface-muted transition-colors cursor-pointer"
                          >
                            {item.isTrending ? (
                              <TrendUpIcon
                                size={13}
                                weight="bold"
                                className="text-brand-accent"
                              />
                            ) : (
                              <span className="text-ink-muted">•</span>
                            )}
                            <span>{item.query}</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section className="border-t border-line pt-compact">
                    <div className="mb-2 flex items-center justify-between">
                      <h4 className="flex items-center gap-1.5 text-caption font-bold text-ink-primary">
                        <ClockCounterClockwiseIcon size={14} weight="bold" />
                        <span>Terakhir yang dicari</span>
                      </h4>
                      {recentSearches.length > 0 && (
                        <button
                          type="button"
                          onClick={() => {
                            setRecentSearches([]);
                            try {
                              localStorage.removeItem(RECENT_SEARCH_KEY);
                            } catch {
                              // Abaikan.
                            }
                          }}
                          className="text-micro font-medium text-ink-muted hover:text-brand-accent cursor-pointer"
                        >
                          Hapus
                        </button>
                      )}
                    </div>
                    {recentSearches.length > 0 ? (
                      <div className="flex flex-wrap gap-1.5">
                        {recentSearches.map((term) => (
                          <button
                            key={term}
                            type="button"
                            onClick={() => {
                              setQuery(term);
                              submitSearch(term);
                            }}
                            className="rounded-pill bg-surface-muted px-3 py-1 text-micro font-medium text-ink-secondary hover:bg-brand-primary-tint hover:text-brand-primary-text transition-colors cursor-pointer"
                          >
                            {term}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <p className="text-micro text-ink-muted">
                        Belum ada riwayat pencarian terbaru.
                      </p>
                    )}
                  </section>
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
