import { Suspense } from "react";
import {
  // getCampaignBanner,
  getHomePageData,
  getLiveStream,
  getPopularTags,
} from "@/lib/news";
import { Container } from "@/components/ui/Container";
import { AdSlot } from "@/components/ui/AdSlot";
import { SectionHeading } from "@/components/ui/SectionHeading";
// import { CampaignBanner } from "@/components/news/CampaignBanner";
import { NewsCardVertical } from "@/components/news/NewsCardVertical";
import { NewsHeroCard } from "@/components/news/NewsHeroCard";
import { VideoStoriesStrip } from "@/components/news/VideoStoriesStrip";
import { LiveStreamCard } from "@/components/news/LiveStreamCard";
import { TagPopulerWidget } from "@/components/news/TagPopulerWidget";
import { PopularNewsWidget } from "@/components/news/PopularNewsWidget";
import { SidebarPhotoGrid } from "@/components/news/SidebarPhotoGrid";
import { NewsFeedSection } from "@/components/news/NewsFeedSection";

interface HomePageProps {
  searchParams: Promise<{
    category?: string;
    tag?: string;
    q?: string;
  }>;
}

async function HomeMainContent({
  searchParamsPromise,
}: {
  searchParamsPromise: HomePageProps["searchParams"];
}) {
  const params = await searchParamsPromise;
  const activeCategory = params.category ?? "";
  const activeTag = params.tag ?? "";
  const activeQuery = params.q ?? "";

  const {
    headline,
    topFeatured,
    popularArticles,
    spotlightVideos,
    galleryItems,
    feedArticles,
  } = getHomePageData({
    category: activeCategory,
    tag: activeTag,
    query: activeQuery,
  });

  const popularTags = getPopularTags();
  const liveStream = getLiveStream();
  const showDefaultHero = !activeCategory && !activeTag && !activeQuery;

  return (
    <div className="flex flex-col gap-panel">
      {/* 5 Kartu Sorotan Atas khusus Desktop */}
      {showDefaultHero && (
        <section aria-label="Berita Sorotan Atas" className="hidden md:block">
          <div className="grid grid-cols-3 gap-card lg:grid-cols-5">
            {topFeatured.map((article, idx) => (
              <NewsCardVertical
                key={article.id}
                article={article}
                priority={idx < 3}
              />
            ))}
          </div>
        </section>
      )}

      {/* Video Stories & Live Banner khusus Mobile */}
      {showDefaultHero && (
        <div className="flex flex-col gap-card md:hidden">
          <VideoStoriesStrip stories={spotlightVideos} />
          <LiveStreamCard live={liveStream} />
        </div>
      )}

      {/* Grid Utama*/}
      <div className="grid-portal-layout">
        {/* Kolom Kiri Utama */}
        <div className="min-w-0 flex flex-col gap-section">
          {showDefaultHero && (
            <>
              <NewsHeroCard
                headline={headline}
                subLinks={topFeatured.slice(0, 2)}
              />

              {/* Tag Terpopuler 2 kolom pada Mobile */}
              <div className="md:hidden">
                <TagPopulerWidget
                  tags={popularTags}
                  layout="grid"
                  title="Tag Terpopuler"
                />
              </div>

              {/* Strip 20Detik Stories pada Desktop */}
              <div className="hidden md:block">
                <VideoStoriesStrip stories={spotlightVideos} />
              </div>
            </>
          )}

          <AdSlot variant="banner" />

          {/* Grid Pilihan Editor 3 Kolom */}
          {showDefaultHero && (
            <section aria-label="Pilihan Editor">
              <SectionHeading
                title="Pilihan Editor"
                href="/#indeks"
                accentBar
                className="mb-compact"
              />
              <div className="grid grid-cols-1 gap-card sm:grid-cols-3">
                {galleryItems.slice(0, 3).map((item) => (
                  <NewsCardVertical key={item.id} article={item} showMeta />
                ))}
              </div>
            </section>
          )}

          {/* Feed Berita Terkini + Filter */}
          <NewsFeedSection
            key={`${activeCategory}-${activeTag}-${activeQuery}`}
            articles={feedArticles}
            initialCategory={activeCategory}
            initialTag={activeTag}
            initialQuery={activeQuery}
          />

          {/* Widget Terpopuler & Foto khusus Mobile/Tablet */}
          <div className="flex flex-col gap-panel lg:hidden">
            <PopularNewsWidget articles={popularArticles} />
            <SidebarPhotoGrid title="detikFoto" articles={galleryItems} />
          </div>
        </div>

        {/* Kolom Sidebar Desktop */}
        <aside
          aria-label="Sidebar Berita"
          className="hidden lg:flex lg:flex-col lg:gap-panel"
        >
          <TagPopulerWidget tags={popularTags} layout="list" />
          <PopularNewsWidget articles={popularArticles} />
          <LiveStreamCard live={liveStream} />
          <AdSlot variant="rectangle" />
          <SidebarPhotoGrid
            title="Video"
            articles={spotlightVideos}
            href="/?category=20detik"
            isVideo
          />
          <SidebarPhotoGrid
            title="Foto"
            articles={galleryItems}
            href="/?category=detiktravel"
          />
        </aside>
      </div>
    </div>
  );
}

function HomeFeedFallback() {
  return (
    <div className="grid-portal-layout">
      <div className="h-hero-h animate-pulse rounded-feature bg-surface-muted" />
      <div className="hidden h-hero-h animate-pulse rounded-feature bg-surface-muted lg:block" />
    </div>
  );
}

// Halaman Utama
export default function HomePage({ searchParams }: HomePageProps) {
  // const campaign = getCampaignBanner();

  return (
    <main className="py-compact md:py-card">
      <Container className="flex flex-col gap-card">
        <AdSlot variant="leaderboard" className="hidden md:flex" />
        {/* <CampaignBanner campaign={campaign} /> */}

        <Suspense fallback={<HomeFeedFallback />}>
          <HomeMainContent searchParamsPromise={searchParams} />
        </Suspense>
      </Container>
    </main>
  );
}
