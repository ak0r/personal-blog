import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { getAllEntries, getPostUrl, getNoteUrl } from '@/utils/content';
import { getConfig } from '@/utils/config';

export const prerender = true;

export const GET: APIRoute = async ({ site }) => {
  const siteConfig = await getConfig();
  const entries = await getAllEntries();

  return rss({
    title: siteConfig.title,
    description: siteConfig.description,
    site: site!,
    items: entries.map((entry) => ({
      title: entry.data.title,
      description: entry.data.description,
      pubDate: entry.data.published,
      link: entry.collection === 'posts'
        ? getPostUrl(entry.id, entry.filePath)
        : getNoteUrl(entry.id, entry.filePath),
    })),
  });
};
