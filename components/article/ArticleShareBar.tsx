"use client";

import { useState } from "react";
import {
  BookmarkSimpleIcon,
  ChatCircleIcon,
  CheckIcon,
  FacebookLogoIcon,
  LinkSimpleIcon,
  NewspaperIcon,
  ShareNetworkIcon,
  WhatsappLogoIcon,
  XLogoIcon,
} from "@phosphor-icons/react";

interface ArticleShareBarProps {
  title: string;
  commentsCount: number;
}

/**
 * Baris button bagikan (Share), salin tautan, simpan artikel (Bookmark), dan lompat ke komentar.
 */
export function ArticleShareBar({
  title,
  commentsCount,
}: ArticleShareBarProps) {
  const [copied, setCopied] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);

  async function handleCopyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  function handleSharePopup(platform: "facebook" | "x" | "whatsapp") {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(title);
    const targetMap = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      x: `https://twitter.com/intent/tweet?text=${text}&url=${url}`,
      whatsapp: `https://wa.me/?text=${text}%20${url}`,
    };
    window.open(targetMap[platform], "_blank", "noopener,noreferrer");
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-compact border-y border-line py-2.5">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => handleSharePopup("facebook")}
          aria-label="Bagikan ke Facebook"
          className="flex h-8 w-8 items-center justify-center rounded-pill bg-social-facebook text-ink-inverse hover:opacity-90 transition-opacity cursor-pointer"
        >
          <FacebookLogoIcon size={16} weight="fill" />
        </button>
        <button
          type="button"
          onClick={() => handleSharePopup("x")}
          aria-label="Bagikan ke X"
          className="flex h-8 w-8 items-center justify-center rounded-pill bg-social-x text-ink-inverse hover:opacity-90 transition-opacity cursor-pointer"
        >
          <XLogoIcon size={15} weight="bold" />
        </button>
        <button
          type="button"
          onClick={() => handleSharePopup("whatsapp")}
          aria-label="Bagikan ke WhatsApp"
          className="flex h-8 w-8 items-center justify-center rounded-pill bg-social-whatsapp text-ink-inverse hover:opacity-90 transition-opacity cursor-pointer"
        >
          <WhatsappLogoIcon size={16} weight="fill" />
        </button>
        <button
          type="button"
          onClick={handleCopyLink}
          aria-label="Salin tautan berita"
          className="inline-flex h-8 items-center gap-1 rounded-pill border border-line bg-surface-subtle px-2.5 text-micro font-semibold text-ink-secondary hover:border-brand-primary hover:text-brand-primary-text transition-colors cursor-pointer"
        >
          {copied ? (
            <>
              <CheckIcon size={14} weight="bold" className="text-brand-green" />
              <span className="text-brand-green">Tersalin</span>
            </>
          ) : (
            <>
              <LinkSimpleIcon size={14} weight="bold" />
              <span className="hidden sm:inline">Salin Tautan</span>
            </>
          )}
        </button>
        <button
          type="button"
          onClick={() => setBookmarked((prev) => !prev)}
          aria-pressed={bookmarked}
          aria-label={bookmarked ? "Hapus dari simpanan" : "Simpan berita"}
          className={`inline-flex h-8 items-center gap-1 rounded-pill border px-2.5 text-micro font-semibold transition-colors cursor-pointer ${
            bookmarked
              ? "border-brand-primary bg-brand-primary-tint text-brand-primary-text"
              : "border-line bg-surface-subtle text-ink-secondary hover:border-brand-primary"
          }`}
        >
          <BookmarkSimpleIcon size={14} weight={bookmarked ? "fill" : "bold"} />
          <span className="hidden sm:inline">
            {bookmarked ? "Disimpan" : "Simpan"}
          </span>
        </button>
        <a
          href="#komentar"
          className="inline-flex h-8 items-center gap-1 rounded-pill border border-line bg-surface-subtle px-2.5 text-micro font-semibold text-ink-secondary hover:border-brand-primary hover:text-brand-primary-text transition-colors"
        >
          <ChatCircleIcon size={14} weight="bold" />
          <span>{commentsCount}</span>
        </a>
      </div>

      <span className="inline-flex items-center gap-1.5 rounded-pill border border-line bg-surface-subtle px-3 py-1 text-micro font-semibold text-ink-secondary">
        <ShareNetworkIcon
          size={13}
          weight="bold"
          className="text-brand-primary-text"
        />
        <NewspaperIcon size={13} weight="bold" className="text-brand-accent" />
        <span>Google News</span>
      </span>
    </div>
  );
}
