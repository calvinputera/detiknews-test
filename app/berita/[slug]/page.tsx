import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CaretRightIcon } from "@phosphor-icons/react/dist/ssr";
import {
  getAllArticleSlugs,
  getArticleBySlug,
  getLiveStream,
  getPopularTags,
  getRelatedAndRecommended,
} from "@/lib/news";
import { Container } from "@/components/ui/Container";
import { AdSlot } from "@/components/ui/AdSlot";
import { Badge } from "@/components/ui/Badge";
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

export default async function ArticleDetailPage({
  params,
}: ArticleDetailPageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const { related, recommended, regional, popular, latest } =
    getRelatedAndRecommended(article.slug, article.categorySlug);
  const liveStream = getLiveStream();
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
        </nav>

        <div className="grid-portal-layout">
          {/* Kolom Artikel Utama */}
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
                <span className="font-bold text-brand-accent">
                  {article.author}
                </span>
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
            <figure className="my-card">
              <div className="relative aspect-video w-full overflow-hidden rounded-card bg-surface-muted">
                <Image
                  src={article.image.src}
                  alt={article.image.alt}
                  fill
                  preload
                  sizes="(max-width: 1024px) 100vw, 820px"
                  className="object-cover"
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

          {/* Sidebar Kanan Detail Berita */}
          <aside
            aria-label="Sidebar Detail Berita"
            className="flex flex-col gap-panel lg:sticky lg:top-20"
          >
            <LiveStreamCard live={liveStream} />
            <PopularNewsWidget articles={popular} />
            <AdSlot variant="rectangle" />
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
            <TagPopulerWidget tags={popularTags} />
          </aside>
        </div>
      </Container>
    </main>
  );
}
