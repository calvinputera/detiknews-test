import Link from "next/link";
import {
  CaretDownIcon,
  TelevisionSimpleIcon,
} from "@phosphor-icons/react/dist/ssr";
import { getSearchTrends, getSiteNavigation } from "@/lib/news";
import { Container } from "@/components/ui/Container";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { MenuDrawer } from "./MenuDrawer";
import { SearchBox } from "./SearchBox";
import { AuthButtons } from "./AuthButtons";

// Header portal, brand header, navbar biru utama, sub-navbar, serta strip navigasi mobile
export function SiteHeader() {
  const navigation = getSiteNavigation();
  const searchTrends = getSearchTrends();

  return (
    <header className="w-full bg-surface">
      <div className="sticky top-0 z-30 border-b border-line bg-surface">
        <Container className="flex h-header items-center justify-between gap-compact">
          <div className="flex items-center gap-compact">
            <MenuDrawer
              channels={navigation.channels}
              regionalChannels={navigation.regionalChannels}
              services={navigation.services}
            />
            <div className="md:hidden">
              <BrandLogo size="md" />
            </div>
          </div>

          <div className="hidden md:flex md:flex-1 md:justify-center">
            <SearchBox trends={searchTrends} />
          </div>

          <div className="flex items-center gap-2">
            <div className="md:hidden">
              <SearchBox trends={searchTrends} />
            </div>
            <ThemeToggle compact />
            <Link
              href="/#live-tv"
              aria-label="Tonton Live TV"
              className="inline-flex h-9 items-center gap-1 rounded-pill border border-brand-primary px-2.5 text-micro font-bold text-brand-primary-text hover:bg-brand-primary-tint md:hidden"
            >
              <TelevisionSimpleIcon size={15} weight="bold" />
              <span>LIVE</span>
            </Link>
            <AuthButtons />
          </div>
        </Container>
      </div>

      <Container className="pt-compact pb-2 md:pt-card">
        <div className="mb-compact hidden items-center justify-between md:flex">
          <BrandLogo variant="detikcom" size="lg" />
          <span className="rounded-pill bg-brand-primary-tint px-3 py-1 text-micro font-semibold text-brand-primary-text">
            Edisi Digital • detiknews
          </span>
        </div>

        <nav
          aria-label="Kanal Utama"
          className="hidden md:block overflow-hidden rounded-card shadow-card"
        >
          <ul className="bg-brand-gradient flex items-center justify-between gap-1 px-card py-2.5 text-caption font-bold text-ink-inverse overflow-x-auto scrollbar-none">
            {navigation.channels.map((channel) => (
              <li key={channel.slug} className="shrink-0">
                <Link
                  href={channel.href}
                  className="inline-flex items-center gap-1 rounded-sm px-2 py-1 hover:bg-ink-inverse/15 transition-colors"
                >
                  <span
                    className={
                      channel.hasDropdown ? "text-brand-yellow" : undefined
                    }
                  >
                    {channel.label}
                  </span>
                  {channel.hasDropdown && (
                    <CaretDownIcon size={13} weight="bold" />
                  )}
                </Link>
              </li>
            ))}
          </ul>

          {/* Desktop Sub-Navbar */}
          <ul className="flex items-center gap-panel border-x border-b border-line bg-surface-muted px-card py-2 text-micro font-bold text-ink-primary overflow-x-auto scrollbar-none">
            {navigation.subChannels.map((sub) => (
              <li key={sub.slug} className="shrink-0">
                <Link
                  href={sub.href}
                  className="inline-flex items-center gap-1 hover:text-brand-primary-text transition-colors"
                >
                  <span
                    className={
                      sub.badgeColor === "green"
                        ? "text-brand-green"
                        : undefined
                    }
                  >
                    {sub.label}
                  </span>
                  {sub.badgeColor && (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-pill bg-brand-danger"
                    />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile Channel Strip + Topic Pills */}
        <div className="flex flex-col gap-2 md:hidden">
          <nav
            aria-label="Kanal Mobile"
            className="-mx-card border-b border-line px-card pb-2"
          >
            <ul className="flex items-center gap-card overflow-x-auto scrollbar-none text-caption font-bold text-ink-primary">
              {navigation.channels.slice(0, 7).map((channel, index) => (
                <li key={channel.slug} className="shrink-0">
                  <Link
                    href={channel.href}
                    className="inline-flex items-center gap-1 py-0.5 hover:text-brand-primary-text"
                  >
                    <span>{channel.label}</span>
                    {index % 2 === 0 && (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-pill bg-brand-danger"
                      />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2 overflow-x-auto scrollbar-none py-0.5">
            {navigation.subChannels.slice(0, 4).map((sub) => (
              <Link
                key={sub.slug}
                href={sub.href}
                className="inline-flex shrink-0 items-center gap-1 rounded-pill border border-line bg-surface-subtle px-3 py-1 text-micro font-semibold text-ink-primary hover:border-brand-primary"
              >
                <span>{sub.label}</span>
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-pill bg-brand-danger"
                />
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </header>
  );
}
