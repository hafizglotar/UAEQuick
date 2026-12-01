import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo/metadata';
import { BlogIndex } from '@/components/blog/BlogIndex';

export const metadata: Metadata = buildMetadata({
  title: 'Dubai Home Maintenance Blog | Costs, Tips & Guides | UAE Quick',
  description:
    'Practical guides for Dubai homes - AC repair costs, handyman prices, plumbing problems, deep cleaning checklists and seasonal maintenance advice from our team.',
  path: '/blog',
});

/** Page 1 of the blog: the featured latest guide plus the next six. Later pages live at /blog/page-N. */
export default function BlogPage() {
  return <BlogIndex page={1} />;
}
