export type CategorySlug =
  | 'detiknews'
  | 'detikfinance'
  | 'detikhot'
  | 'detikinet'
  | 'detiksport'
  | 'detikoto'
  | 'detiktravel'
  | 'detikfood'
  | 'detikhealth'
  | 'wolipop'
  | '20detik';

export interface ArticleImage {
  src: string;
  alt: string;
  caption: string;
}

export interface ArticleRelatedLink {
  title: string;
  slug: string;
}

export interface ArticleBodyBlock {
  type: 'paragraph' | 'heading' | 'image' | 'readAlso' | 'video';
  content?: string;
  image?: ArticleImage;
  readAlso?: ArticleRelatedLink;
  videoTitle?: string;
  videoDuration?: string;
  videoSrc?: string;
}

export interface ArticleComment {
  id: string;
  author: string;
  avatarColor: 'blue' | 'orange' | 'red' | 'teal';
  timeAgo: string;
  content: string;
  likes: number;
  dislikes: number;
  repliesCount: number;
  replies?: ArticleComment[];
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  categorySlug: CategorySlug;
  subCategory: string;
  author: string;
  authorRole: string;
  publishedAt: string;
  timeAgo: string;
  image: ArticleImage;
  tags: string[];
  summaryPoints: string[];
  body: ArticleBodyBlock[];
  comments: ArticleComment[];
  isHeadline?: boolean;
  isTopFeatured?: boolean;
  popularRank?: number;
  viewsCount: number;
  type: 'article' | 'video' | 'photo';
  duration?: string;
}

export interface NavChannel {
  label: string;
  href: string;
  slug: string;
  hasDropdown?: boolean;
  badgeColor?: 'red' | 'green' | 'yellow';
}

export interface PopularTag {
  id: string;
  label: string;
  slug: string;
  isHot?: boolean;
}

export interface SearchTrendItem {
  rank?: number;
  query: string;
  isTrending?: boolean;
  type: 'trending' | 'promoted';
}

export interface CampaignBannerData {
  id: string;
  badgeTitle: string;
  badgeSubtitle: string;
  ctaLabel: string;
  title: string;
  timeAgo: string;
  imageSrc: string;
  slug: string;
}

export interface LiveStreamData {
  id: string;
  programName: string;
  title: string;
  viewersCount: string;
  imageSrc: string;
  videoSrc?: string;
  isLive: boolean;
}

export interface FooterColumn {
  title: string;
  columns?: number;
  links: { label: string; href: string }[];
}

export interface NewsDataset {
  navigation: {
    channels: NavChannel[];
    subChannels: NavChannel[];
    regionalChannels: NavChannel[];
    services: NavChannel[];
  };
  campaignBanner: CampaignBannerData;
  liveStream: LiveStreamData;
  popularTags: PopularTag[];
  searchTrends: SearchTrendItem[];
  articles: Article[];
  footerColumns: FooterColumn[];
}
