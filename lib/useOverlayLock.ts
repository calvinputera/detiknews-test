"use client";

import { useEffect } from "react";

// Mengunci scroll latar belakang (html & body) dan menangani tombol Esc selama overlay (drawer, search panel, atau modal) aktif
export function useOverlayLock(isActive: boolean, onClose: () => void) {
  useEffect(() => {
    if (!isActive) return;

    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;

    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
    };
  }, [isActive, onClose]);
}
