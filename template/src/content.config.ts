import { defineCollection } from 'astro:content';
import { z } from "astro/zod";
import { glob } from 'astro/loaders';

export const POSTS_PATH = "src/content/posts/";
export const PAGES_PATH = "src/content/pages/";
export const NOTES_PATH = "src/content/notes/";

function removeDupsAndLowerCase(array: string[]) {
	if (!array.length) return array;
	const lowercaseItems = array.map((str) => str.toLowerCase());
	const distinctItems = new Set(lowercaseItems);
	return Array.from(distinctItems);
}

// Author-defined extension point — Template assigns no meaning to any key
// inside `meta`. See site/config.md's `browse.dimensions` for how a key
// becomes a browsable dimension.
const metaSchema = z.record(z.string(), z.union([z.string(), z.array(z.string())])).optional();

const pages = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/pages' }),
  schema: z.object({
    title:   z.string(),
    description: z.string().optional(),
    updated: z.coerce.date().optional(),
    lang:    z.string().optional(),
  }),
});

const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: z.object({
    title:       z.string(),
    description: z.string().optional(),
    published:   z.coerce.date(),
    updated:     z.coerce.date().optional(),
    category:    z.string().optional().default('Travels'),
    tags:        z.array(z.string()).transform(removeDupsAndLowerCase).optional(),
    cover:       z.string().optional(),
    featured:    z.boolean().default(false),
    draft:       z.boolean().default(false),
    lang:        z.string().optional(),
    series:      z.string().optional(),
    seriesOrder: z.number().int().positive().optional(),
    meta:        metaSchema,
  }),
});

const notes = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/notes' }),
  schema: z.object({
    title:       z.string(),
    description: z.string().optional(),
    published:   z.coerce.date(),
    updated:     z.coerce.date().optional(),
    draft:       z.boolean().default(false),
    category:    z.string().optional(),
    color:       z.string().optional(),
    tags:      z.array(z.string()).transform(removeDupsAndLowerCase).optional(),
    lang:      z.string().optional(),
    meta:      metaSchema,
  }),
});

// ── siteConfig ────────────────────────────────────────────────────────────────
const siteConfig = defineCollection({
  loader: glob({ pattern: 'config.md', base: './src/content/site' }),
  schema: z.object({
    title:       z.string().optional(),
    description: z.string().optional(),
    url:         z.string().optional(),
    locale:      z.string().optional(),
    author:      z.object({
      name:    z.string(),
      handle:  z.string().optional(),
      bio:     z.string().optional(),
      url:     z.string().optional(),
      avatar:  z.string().optional(),
    }).optional(),
    logo:       z.string().optional(),
    navigation: z.array(z.object({
      title: z.string(),
      url:   z.string(),
    })).optional(),
    footerLinks: z.array(z.object({
      title: z.string(),
      url:   z.string(),
    })).optional(),
    social: z.array(z.object({
      name:        z.string(),
      url:         z.string(),
      username:    z.string().optional(),
      category:    z.string(),
      description: z.string().optional(),
      icon:        z.enum([
        'github', 'codeberg', 'mastodon', 'twitter', 'rss', 'email',
        'instagram', 'youtube', 'medium', 'flickr', 'polarsteps', 'linkedin',
      ]).optional(),
    })).optional(),
    heroText:       z.string().optional(),
    footerCredits:  z.string().optional(),
    postsPerPage:   z.number().optional(),
    recentPosts:    z.number().optional(),
    showLogo:       z.boolean().optional(),
    browse: z.object({
      dimensions: z.array(
        z.object({
          key: z.string(),
          slug: z.string(),
          title: z.string(),
        }),
      ).optional(),
    }).optional(),
  }),
})

export const collections = { pages, posts, notes, siteConfig };
