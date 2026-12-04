import Link from "next/link";
import {
  FacebookLogoIcon,
  InstagramLogoIcon,
  LinkedinLogoIcon,
  TiktokLogoIcon,
  WhatsappLogoIcon,
  XLogoIcon,
  YoutubeLogoIcon,
} from "@phosphor-icons/react/dist/ssr";
import { getFooterColumns } from "@/lib/news";
import { Container } from "@/components/ui/Container";
import { BrandLogo } from "@/components/ui/BrandLogo";

const SOCIAL_LINKS = [
  {
    name: "WhatsApp",
    href: "#whatsapp",
    bgClass: "bg-social-whatsapp",
    icon: <WhatsappLogoIcon size={16} weight="fill" />,
  },
  {
    name: "Facebook",
    href: "#facebook",
    bgClass: "bg-social-facebook",
    icon: <FacebookLogoIcon size={16} weight="fill" />,
  },
  {
    name: "X (Twitter)",
    href: "#x",
    bgClass: "bg-social-x",
    icon: <XLogoIcon size={16} weight="bold" />,
  },
  {
    name: "Instagram",
    href: "#instagram",
    bgClass: "bg-social-instagram",
    icon: <InstagramLogoIcon size={16} weight="fill" />,
  },
  {
    name: "LinkedIn",
    href: "#linkedin",
    bgClass: "bg-social-linkedin",
    icon: <LinkedinLogoIcon size={16} weight="fill" />,
  },
  {
    name: "YouTube",
    href: "#youtube",
    bgClass: "bg-social-youtube",
    icon: <YoutubeLogoIcon size={16} weight="fill" />,
  },
  {
    name: "TikTok",
    href: "#tiktok",
    bgClass: "bg-social-x",
    icon: <TiktokLogoIcon size={16} weight="fill" />,
  },
] as const;

// Footer multi-kolom portal detikcom / detiknews
export function Footer() {
  const columns = getFooterColumns();

  return (
    <footer className="mt-section border-t-4 border-brand-primary bg-surface-subtle text-ink-secondary">
      <Container className="py-section">
        <div className="grid grid-cols-1 gap-panel lg:grid-cols-6">
          {/* Kolom Brand & Media Sosial */}
          <div className="flex flex-col items-center text-center lg:col-span-2 lg:items-start lg:text-left">
            <BrandLogo variant="detikcom" size="lg" />
            <p className="mt-1 text-micro font-medium text-ink-muted">
              part of{" "}
              <span className="font-bold text-brand-primary-text">
                detiknetwork
              </span>
            </p>

            <div className="mt-panel">
              <p className="mb-compact text-micro font-semibold text-ink-primary">
                Connect With Us
              </p>
              <ul className="flex flex-wrap items-center justify-center gap-2 lg:justify-start">
                {SOCIAL_LINKS.map((social) => (
                  <li key={social.name}>
                    <Link
                      href={social.href}
                      aria-label={social.name}
                      className={`flex h-8 w-8 items-center justify-center rounded-pill text-ink-inverse transition-transform hover:-translate-y-0.5 ${social.bgClass}`}
                    >
                      {social.icon}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-panel flex flex-wrap justify-center gap-2 lg:justify-start">
              <span className="rounded-card border border-line-strong bg-surface px-2.5 py-1 text-micro font-bold text-ink-primary">
                App Store
              </span>
              <span className="rounded-card border border-line-strong bg-surface px-2.5 py-1 text-micro font-bold text-ink-primary">
                Google Play
              </span>
            </div>

            <p className="mt-panel text-micro text-ink-muted">
              Copyright © 2026 detikcom. All right reserved.
            </p>
          </div>

          {/* 4 Kolom Link Direktori */}
          {columns.map((column) => (
            <div key={column.title} className="hidden lg:block">
              <h3 className="mb-compact text-caption font-bold text-ink-primary">
                {column.title}
              </h3>
              <ul
                className={
                  column.columns === 2
                    ? "grid grid-cols-2 gap-x-compact gap-y-2"
                    : "flex flex-col gap-2"
                }
              >
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-micro text-ink-muted hover:text-brand-primary-text transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </footer>
  );
}
