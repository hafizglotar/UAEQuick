import { posts } from '@/lib/data/blog';
import type { BlogPost } from '@/lib/data/types';

/**
 * Blog index pagination.
 * Page 1 (/blog) shows the newest post as a featured card plus the next 6.
 * Every later page (/blog/page-N) shows 6.
 */
export const FEATURED = 1;
export const PER_PAGE = 6;

/** Newest-first so the latest guide is the featured one. */
export const sortedPosts: BlogPost[] = [...posts].sort(
  (a, b) => +new Date(b.datePublished) - +new Date(a.datePublished)
);

export const totalPages = Math.max(
  1,
  1 + Math.ceil(Math.max(0, sortedPosts.length - FEATURED - PER_PAGE) / PER_PAGE)
);

/** Page 1 keeps the clean /blog URL; later pages are /blog/page-N. */
export const pageHref = (page: number): string => (page <= 1 ? '/blog' : `/blog/page-${page}`);

/** "page-7" -> 7, or undefined when the slug is not a pagination slug or is out of range. */
export function pageFromSlug(slug: string): number | undefined {
  const m = /^page-(\d+)$/.exec(slug);
  if (!m) return undefined;
  const n = Number(m[1]);
  return n >= 2 && n <= totalPages ? n : undefined;
}

/** Slugs for every page after the first, for generateStaticParams. */
export const pageSlugs = Array.from({ length: Math.max(0, totalPages - 1) }, (_, i) => `page-${i + 2}`);

/** The posts shown on a page: a featured post plus a grid on page 1, a grid only after. */
export function postsFor(page: number): { featured?: BlogPost; grid: BlogPost[] } {
  if (page <= 1) {
    return { featured: sortedPosts[0], grid: sortedPosts.slice(FEATURED, FEATURED + PER_PAGE) };
  }
  const start = FEATURED + PER_PAGE + (page - 2) * PER_PAGE;
  return { grid: sortedPosts.slice(start, start + PER_PAGE) };
}
