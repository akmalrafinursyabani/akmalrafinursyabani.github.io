import type { CollectionEntry } from 'astro:content';

export function slugifyCategory(category: string): string {
  return category
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function formatPostDateTime(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

export function formatPostDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date);
}

export function estimateReadingTime(body: string | undefined): string {
  if (!body) return '2 min read';
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 200));
  return `${minutes} min read`;
}

export function getRelatedPosts(
  currentPost: CollectionEntry<'blog'>,
  allPosts: CollectionEntry<'blog'>[],
  limit = 3
): CollectionEntry<'blog'>[] {
  const others = allPosts
    .filter((post) => post.id !== currentPost.id && !post.data.draft)
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());

  const sameCategory = others.filter(
    (post) => slugifyCategory(post.data.category) === slugifyCategory(currentPost.data.category)
  );
  const fallback = others.filter(
    (post) => slugifyCategory(post.data.category) !== slugifyCategory(currentPost.data.category)
  );

  return [...sameCategory, ...fallback].slice(0, limit);
}
