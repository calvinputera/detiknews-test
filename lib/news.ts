import newsDataJson from "@/data/news-data.json";
import type {
  Article,
  CategorySlug,
  NewsDataset,
  PopularTag,
} from "@/types/news";

const dataset = newsDataJson as NewsDataset;

// Mengambil seluruh konfigurasi navigasi, banner, tag, dan footer untuk layout
export function getSiteNavigation() {
  return dataset.navigation;
}

export function getFooterColumns() {
  return dataset.footerColumns;
}

export function getCampaignBanner() {
  return dataset.campaignBanner;
}

export function getLiveStream() {
  return dataset.liveStream;
}

export function getPopularTags(): PopularTag[] {
  return dataset.popularTags;
}

export function getSearchTrends() {
  return dataset.searchTrends;
}

// Mengambil seluruh daftar berita dengan urutan terbaru
export function getAllArticles(): Article[] {
  return dataset.articles;
}

// Mengambil data terstruktur untuk halaman utama
export function getHomePageData(options?: {
  category?: string;
  tag?: string;
  query?: string;
}) {
  const all = dataset.articles;
  const activeCategory = options?.category?.toLowerCase().trim() || "";
  const activeTag = options?.tag?.toLowerCase().trim() || "";
  const activeQuery = options?.query?.toLowerCase().trim() || "";

  const headline = all.find((item) => item.isHeadline) ?? all[0];
  const topFeatured = all.filter((item) => item.isTopFeatured).slice(0, 5);
  const popularArticles = all
    .filter((item) => typeof item.popularRank === "number")
    .sort((a, b) => (a.popularRank ?? 99) - (b.popularRank ?? 99))
    .slice(0, 5);

  const videoStories = all.filter(
    (item) => item.type === "video" || item.categorySlug === "20detik",
  );
  const spotlightVideos = [...videoStories, ...all.slice(0, 4)].slice(0, 5);
  const galleryItems = all.slice(1, 5);

  let filteredFeed = all.filter((item) => item.id !== headline.id);

  if (activeCategory) {
    filteredFeed = all.filter(
      (item) => item.categorySlug.toLowerCase() === activeCategory,
    );
  }

  if (activeTag) {
    const normalizedTag = activeTag.replace(/-/g, " ");
    filteredFeed = all.filter((item) =>
      item.tags.some(
        (tag) =>
          tag.toLowerCase().includes(normalizedTag) ||
          tag.toLowerCase().replace(/\s+/g, "-") === activeTag,
      ),
    );
  }

  if (activeQuery) {
    filteredFeed = all.filter(
      (item) =>
        item.title.toLowerCase().includes(activeQuery) ||
        item.excerpt.toLowerCase().includes(activeQuery) ||
        item.category.toLowerCase().includes(activeQuery) ||
        item.tags.some((tag) => tag.toLowerCase().includes(activeQuery)),
    );
  }

  return {
    headline,
    topFeatured,
    popularArticles,
    spotlightVideos,
    galleryItems,
    feedArticles: filteredFeed,
    activeCategory: activeCategory as CategorySlug | "",
    activeTag,
    activeQuery,
  };
}

// Mengambil detail satu artikel berdasarkan slug
export function getArticleBySlug(slug: string): Article | undefined {
  return dataset.articles.find((article) => article.slug === slug);
}

// Mengambil semua slug artikel untuk static params
export function getAllArticleSlugs(): string[] {
  return dataset.articles.map((article) => article.slug);
}

// Mengambil artikel terkait dan rekomendasi untuk halaman detail berita
export function getRelatedAndRecommended(
  currentSlug: string,
  categorySlug: CategorySlug,
) {
  const others = dataset.articles.filter((item) => item.slug !== currentSlug);
  const sameCategory = others.filter(
    (item) => item.categorySlug === categorySlug,
  );
  const differentCategory = others.filter(
    (item) => item.categorySlug !== categorySlug,
  );

  const related = [...sameCategory, ...differentCategory].slice(0, 4);
  const recommended = others.slice(0, 6);
  const regional = [...others].reverse().slice(0, 8);
  const popular = dataset.articles
    .filter((item) => typeof item.popularRank === "number")
    .sort((a, b) => (a.popularRank ?? 99) - (b.popularRank ?? 99))
    .slice(0, 5);
  const latest = others.slice(0, 5);

  return { related, recommended, regional, popular, latest };
}
