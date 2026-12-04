"use client";

import { MoonIcon, SunIcon } from "@phosphor-icons/react";

const THEME_STORAGE_KEY = "detiknews-theme";

// Memanfaatkan atribut data-theme pada <html> sehingga zero-FOUC dan bebas hydration warning
export function ThemeToggle({ compact = false }: { compact?: boolean }) {
  function handleToggleTheme() {
    const html = document.documentElement;
    const current =
      html.getAttribute("data-theme") === "dark" ? "dark" : "light";
    const next = current === "dark" ? "light" : "dark";

    html.setAttribute("data-theme", next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Abaikan jika penyimpanan lokal dibatasi browser.
    }
  }

  return (
    <button
      type="button"
      onClick={handleToggleTheme}
      aria-label="Ubah tema tampilan (Terang / Gelap)"
      title="Ubah mode gelap / terang"
      className={`inline-flex items-center justify-center gap-1.5 rounded-pill border border-line bg-surface-subtle text-ink-secondary hover:border-brand-primary hover:text-brand-primary-text transition-colors cursor-pointer ${
        compact ? "h-9 w-9" : "px-3 py-1.5 text-caption font-medium"
      }`}
    >
      <SunIcon
        size={18}
        weight="bold"
        className="hidden dark:block text-brand-yellow"
      />
      <MoonIcon
        size={18}
        weight="bold"
        className="block dark:hidden text-brand-primary-text"
      />
      {!compact && (
        <>
          <span className="hidden dark:inline">Terang</span>
          <span className="inline dark:hidden">Gelap</span>
        </>
      )}
    </button>
  );
}
