import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CaretRightIcon } from "@phosphor-icons/react/dist/ssr";
import {
  getAllArticleSlugs,
  getArticleBySlug,
  getLiveStream,
  getPopularArticles,
  getPopularTags,
  getRelatedAndRecommended,
} from "@/lib/news";
import { Container } from "@/components/ui/Container";
import { AdSlot } from "@/components/ui/AdSlot";
import { Badge } from "@/components/ui/Badge";
import { LazyImage } from "@/components/ui/LazyImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { NewsCardHorizontal } from "@/components/news/NewsCardHorizontal";
import { PopularNewsWidget } from "@/components/news/PopularNewsWidget";
import { SidebarPhotoGrid } from "@/components/news/SidebarPhotoGrid";
import { TagPopulerWidget } from "@/components/news/TagPopulerWidget";
import { LiveStreamCard } from "@/components/news/LiveStreamCard";
import { ArticleShareBar } from "@/components/article/ArticleShareBar";
import { ArticleSummaryBox } from "@/components/article/ArticleSummaryBox";
import { ArticleBodyReader } from "@/components/article/ArticleBodyReader";
import { ArticleComments } from "@/components/article/ArticleComments";
import { ArticleRelatedLists } from "@/components/article/ArticleRelatedLists";

interface ArticleDetailPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export function generateStaticParams() {
  return getAllArticleSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ArticleDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return {
      title: "Berita Tidak Ditemukan - detiknews",
    };
  }

  return {
    title: `${article.title} - ${article.category}`,
    description: article.excerpt,
  };
}

async function resolveArticle(params: ArticleDetailPageProps["params"]) {
  const { slug } = await params;
  return getArticleBySlug(slug);
}

async function ArticleBreadcrumb({
  params,
}: Pick<ArticleDetailPageProps, "params">) {
  const article = await resolveArticle(params);
  if (!article) return null;

  return (
    <>
      <CaretRightIcon size={11} weight="bold" />
      <Link
        href={`/?category=${article.categorySlug}`}
        className="hover:text-brand-primary-text"
      >
        {article.category}
      </Link>
      <CaretRightIcon size={11} weight="bold" />
      <span className="font-semibold text-ink-secondary">
        {article.subCategory}
      </span>
    </>
  );
}

async function ArticleMainColumn({
  params,
}: Pick<ArticleDetailPageProps, "params">) {
  const article = await resolveArticle(params);

  if (!article) {
    notFound();
  }

  const { related, recommended, regional } = getRelatedAndRecommended(
    article.slug,
    article.categorySlug,
  );

  return (
    <article className="min-w-0">
      <header className="mb-card">
        <div className="mb-2 flex items-center gap-2">
          <Badge tone="brand">{article.category}</Badge>
          <span className="text-micro font-semibold text-ink-muted">
            {article.subCategory}
          </span>
        </div>

        <h1 className="text-headline-xl font-extrabold text-brand-primary-text md:text-display">
          {article.title}
        </h1>

        <div className="mt-compact flex flex-wrap items-center gap-x-2 gap-y-1 text-caption">
          <span className="font-bold text-brand-accent">{article.author}</span>
          <span className="text-ink-muted">- {article.authorRole}</span>
          <span aria-hidden="true" className="text-ink-muted">
            •
          </span>
          <time className="text-ink-muted">{article.publishedAt}</time>
        </div>
      </header>

      <ArticleShareBar
        title={article.title}
        commentsCount={article.comments.length}
      />

      {/* Foto Utama Artikel */}
      <figure className="group my-card">
        <div className="relative isolate aspect-video w-full overflow-hidden rounded-card bg-surface-muted">
          <LazyImage
            src={article.image.src}
            alt={article.image.alt}
            fill
            preload
            sizes="(max-width: 1024px) 100vw, 820px"
            className="object-cover group-hover:scale-[1.03]"
          />
        </div>
        <figcaption className="mt-2 text-micro text-ink-muted">
          {article.image.caption}
        </figcaption>
      </figure>

      {/* Kotak Ringkasan Poin Penting */}
      <ArticleSummaryBox points={article.summaryPoints} />

      {/* Isi Berita */}
      <ArticleBodyReader blocks={article.body} />

      {/* Share Bar Bawah & Daftar Tag */}
      <div className="mt-panel">
        <ArticleShareBar
          title={article.title}
          commentsCount={article.comments.length}
        />
      </div>

      <section aria-label="Tag Artikel" className="mt-card">
        <ul className="flex flex-wrap gap-2">
          {article.tags.map((tag) => (
            <li key={tag}>
              <Link
                href={`/?tag=${encodeURIComponent(tag.toLowerCase().replace(/\s+/g, "-"))}`}
                className="inline-flex items-center whitespace-nowrap rounded-pill border border-line bg-surface-subtle px-3 py-1 text-micro font-semibold text-ink-secondary hover:border-brand-primary hover:text-brand-primary-text transition-colors"
              >
                #{tag}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Berita Terkait & Rekomendasi */}
      <ArticleRelatedLists
        related={related}
        recommended={recommended}
        regional={regional}
      />

      {/* Kolom Komentar */}
      <ArticleComments initialComments={article.comments} />
    </article>
  );
}

async function ArticleSidebarDynamic({
  params,
}: Pick<ArticleDetailPageProps, "params">) {
  const article = await resolveArticle(params);
  if (!article) return null;

  const { recommended, latest } = getRelatedAndRecommended(
    article.slug,
    article.categorySlug,
  );

  return (
    <>
      <SidebarPhotoGrid
        title="Video"
        articles={recommended}
        href="/?category=20detik"
        isVideo
      />
      <section aria-label="Berita Terkini">
        <SectionHeading
          title="Berita Terkini"
          href="/"
          className="mb-compact border-b border-line pb-2"
        />
        <div className="flex flex-col">
          {latest.slice(0, 4).map((item) => (
            <NewsCardHorizontal key={item.id} article={item} compact />
          ))}
        </div>
      </section>
    </>
  );
}

function BreadcrumbFallback() {
  return (
    <span className="inline-block h-3.5 w-32 animate-pulse rounded bg-surface-muted" />
  );
}

function ArticleMainFallback() {
  return (
    <div className="min-w-0 space-y-card">
      <div className="space-y-3">
        <div className="h-5 w-28 animate-pulse rounded bg-surface-muted" />
        <div className="h-9 w-full animate-pulse rounded bg-surface-muted" />
        <div className="h-9 w-4/5 animate-pulse rounded bg-surface-muted" />
        <div className="h-4 w-56 animate-pulse rounded bg-surface-muted" />
      </div>
      <div className="aspect-video w-full animate-pulse rounded-card bg-surface-muted" />
      <div className="space-y-2.5">
        <div className="h-4 w-full animate-pulse rounded bg-surface-muted" />
        <div className="h-4 w-full animate-pulse rounded bg-surface-muted" />
        <div className="h-4 w-5/6 animate-pulse rounded bg-surface-muted" />
      </div>
    </div>
  );
}

function SidebarDynamicFallback() {
  return (
    <div className="space-y-panel">
      <div className="h-52 animate-pulse rounded-card bg-surface-muted" />
      <div className="h-64 animate-pulse rounded-card bg-surface-muted" />
    </div>
  );
}

export default function ArticleDetailPage({ params }: ArticleDetailPageProps) {
  const liveStream = getLiveStream();
  const popular = getPopularArticles();
  const popularTags = getPopularTags();

  return (
    <main className="py-compact md:py-card">
      <Container className="flex flex-col gap-card">
        <AdSlot variant="leaderboard" className="hidden md:flex" />

        {/* Breadcrumb Navigasi */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1 text-micro font-medium text-ink-muted"
        >
          <Link href="/" className="hover:text-brand-primary-text">
            detikcom
          </Link>
          <Suspense fallback={<BreadcrumbFallback />}>
            <ArticleBreadcrumb params={params} />
          </Suspense>
        </nav>

        <div className="grid-portal-layout">
          {/* Kolom Artikel Utama */}
          <Suspense fallback={<ArticleMainFallback />}>
            <ArticleMainColumn params={params} />
          </Suspense>

          {/* Sidebar Kanan Detail Berita */}
          <aside
            aria-label="Sidebar Detail Berita"
            className="flex flex-col gap-panel lg:sticky lg:top-20"
          >
            <LiveStreamCard live={liveStream} />
            <PopularNewsWidget articles={popular} />
            <AdSlot variant="rectangle" />
            <Suspense fallback={<SidebarDynamicFallback />}>
              <ArticleSidebarDynamic params={params} />
            </Suspense>
            <TagPopulerWidget tags={popularTags} />
          </aside>
        </div>
      </Container>
    </main>
  );
}
