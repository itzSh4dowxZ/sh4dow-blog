import { getCollection, type CollectionEntry } from 'astro:content';

export const sections = {
  writeups: { path: 'write-ups', label: 'Write-ups' },
  articles: { path: 'articles', label: 'Articles' },
} as const;

export type Section = keyof typeof sections;
export type Post = CollectionEntry<Section>;

export async function getPosts(section?: Section): Promise<Post[]> {
  const posts = section
    ? await getCollection(section)
    : (await Promise.all([getCollection('articles'), getCollection('writeups')])).flat();

  return posts.sort((first, second) => second.data.date.localeCompare(first.data.date));
}

export function postUrl(post: Post): string {
  return `/${sections[post.collection].path}/${post.id}/`;
}

export function formatDate(date: string): string {
  return new Intl.DateTimeFormat('es', {
    dateStyle: 'long',
    timeZone: 'UTC',
  }).format(new Date(date));
}
