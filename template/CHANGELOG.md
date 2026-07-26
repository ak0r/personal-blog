# Changelog

All notable changes to this project are documented here. Format loosely
follows [Keep a Changelog](https://keepachangelog.com/) — no version
numbers, since this project doesn't tag releases; entries are grouped
instead.

## [Unreleased]

- Added `BackLink` (`src/components/BackLink.astro`) — a small, generic
  "back" link (explicit `href`/`label` props, no client JS), extracted
  from the browse pages' hand-written back link. Now used on every page
  except the homepage: `/about`/`/now`/`/colophon`/`/intro` and
  `/posts`/`/notes`/`/browse`/`/social` back to Home, post/note detail
  pages back to their listing (`/posts`/`/notes`), browse dimension/value
  pages back to their parent level (unchanged from before), and `/404`
  back to Home.

## Prior history

- Added `/rss.xml` (`@astrojs/rss`) — a single feed combining posts and
  notes, sorted by published date. The RSS icon links on `/posts` and
  `/notes` were pointing at this path already; it just didn't exist
  until now.
- Added `robots.txt` (`src/pages/robots.txt.ts`, generated so its
  `Sitemap:` line always matches the configured `site`, not a hardcoded
  domain).
- `PageHeader`: restructured layout — title and an optional `actions`
  slot now share one row, with the lede below instead of beside the
  title. Used on `/posts` and `/notes` for the RSS icon link.
- `Section`: the optional CTA/href link now renders below the slotted
  content instead of beside the title.
- Browse pages (`/browse/<slug>/`, `/browse/<slug>/<value>/`): added a
  back link to the parent level.
- `FeedItem`/`NoteFeedItem` compact mode: titles wrap instead of
  truncating, and line-height was increased so Devanagari titles don't
  clip between wrapped lines.
- Homepage: added an intro section above "Recent Writing", sourced from
  the `pages` content collection (`src/content/pages/intro.md`), with a
  screen-reader-only heading.
- Added `404.astro`.
- Command Center: `Cmd/Ctrl+K` dialog with Pagefind search, a
  config-driven Browse list, and a dark/light theme toggle
  (`src/utils/theme.ts`, `data-theme` + `data-pf-theme` attributes).
- Per-page OG image generation (`src/pages/og/[...path].png.ts`) via
  satori/resvg, using the site's own theme tokens and fonts.
- Site config moved from YAML to Markdown
  (`src/content/site/config.md`) — frontmatter is the config, the body is
  in-file field documentation.
- Related-content block on post/note pages, cross-linking an entry's own
  browse-dimension values.
- Fixed inline image path resolution for nested, one-directory-per-entry
  posts, and fixed a slug-doubling bug on the same kind of nested post.
- Obsidian-style callouts (`satteri-callouts`), wired to the site's
  color tokens.
- Unified browse-dimension system (`/browse/`) — config-driven indexes
  over post/note frontmatter (`category`, `tags`, `published`, and
  arbitrary `meta.*` keys).
- Initial project setup: Astro content collections for posts, notes, and
  pages; base layout, typography, and theme tokens.
