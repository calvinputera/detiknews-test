"use client";

import { useState } from "react";
import {
  CaretDownIcon,
  CaretUpIcon,
  ListBulletsIcon,
} from "@phosphor-icons/react";

interface ArticleSummaryBoxProps {
  points: string[];
}

// Summary poin penting artikel (collapsible)
export function ArticleSummaryBox({ points }: ArticleSummaryBoxProps) {
  const [isOpen, setIsOpen] = useState(true);

  if (points.length === 0) return null;

  return (
    <section
      aria-label="Ringkasan Berita"
      className="my-panel rounded-card border border-line bg-surface-subtle p-card"
    >
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between text-left cursor-pointer"
      >
        <span className="flex items-center gap-2 text-headline-sm font-bold text-ink-primary">
          <ListBulletsIcon
            size={18}
            weight="bold"
            className="text-brand-primary-text"
          />
          <span>Ringkasan</span>
        </span>
        <span className="text-ink-muted">
          {isOpen ? (
            <CaretUpIcon size={16} weight="bold" />
          ) : (
            <CaretDownIcon size={16} weight="bold" />
          )}
        </span>
      </button>

      {isOpen && (
        <ul className="mt-compact flex list-disc flex-col gap-2 pl-5 text-caption text-brand-primary-text">
          {points.map((point, index) => (
            <li key={index}>
              <span className="text-ink-secondary">{point}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
