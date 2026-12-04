"use client";

import { useCallback, useState } from "react";
import { createPortal } from "react-dom";
import { UserCircleIcon, XIcon } from "@phosphor-icons/react";
import { useOverlayLock } from "@/lib/useOverlayLock";
import { Button } from "@/components/ui/Button";

// CTA Daftar detikID dan Masuk beserta modal ringkas untuk simulasi interaksi login
export function AuthButtons() {
  const [modalMode, setModalMode] = useState<"register" | "login" | null>(null);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const closeModal = useCallback(() => {
    setModalMode(null);
  }, []);

  useOverlayLock(modalMode !== null, closeModal);

  function openModal(mode: "register" | "login") {
    setSubmitted(false);
    setEmail("");
    setModalMode(mode);
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  }

  return (
    <>
      <div className="hidden md:flex items-center gap-2">
        <Button
          variant="primary"
          size="sm"
          onClick={() => openModal("register")}
        >
          Daftar detikID
        </Button>
        <Button variant="outline" size="sm" onClick={() => openModal("login")}>
          Masuk
        </Button>
      </div>

      {modalMode &&
        createPortal(
          <div
            onClick={closeModal}
            className="fixed inset-0 z-50 flex items-center justify-center bg-scrim/60 p-card backdrop-blur-sm touch-none"
            role="dialog"
            aria-modal="true"
            aria-label="Autentikasi detikID"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-feature border border-line bg-surface p-panel shadow-dropdown"
            >
              <div className="mb-card flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <UserCircleIcon
                    size={24}
                    weight="fill"
                    className="text-brand-primary-text"
                  />
                  <h3 className="text-headline-md font-bold text-ink-primary">
                    {modalMode === "register"
                      ? "Daftar detikID"
                      : "Masuk ke detikID"}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setModalMode(null)}
                  aria-label="Tutup dialog"
                  className="rounded-pill p-1.5 text-ink-muted hover:bg-surface-muted hover:text-ink-primary cursor-pointer"
                >
                  <XIcon size={18} weight="bold" />
                </button>
              </div>

              {submitted ? (
                <div className="rounded-card bg-brand-primary-tint p-card text-caption text-brand-primary-text">
                  <p className="font-semibold">
                    {modalMode === "register"
                      ? "Tautan aktivasi simulasi telah dikirim!"
                      : "Selamat datang kembali di detiknews!"}
                  </p>
                  <p className="mt-1 text-ink-secondary">
                    Akun demo untuk{" "}
                    <span className="font-semibold">{email}</span> siap
                    digunakan.
                  </p>
                  <div className="mt-card flex justify-end">
                    <Button size="sm" onClick={() => setModalMode(null)}>
                      Selesai
                    </Button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-compact"
                >
                  <label className="flex flex-col gap-1 text-caption font-semibold text-ink-secondary">
                    <span>Email atau Nomor Ponsel</span>
                    <input
                      type="email"
                      required
                      autoFocus
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nama@email.com"
                      className="rounded-card border border-line bg-surface-subtle px-3 py-2 text-body text-ink-primary focus:border-brand-primary focus:outline-none"
                    />
                  </label>
                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    className="mt-2 w-full"
                  >
                    {modalMode === "register"
                      ? "Buat Akun detikID"
                      : "Masuk Sekarang"}
                  </Button>
                </form>
              )}
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
