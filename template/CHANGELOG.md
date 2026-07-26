# Changelog

All notable changes to this project are documented here. Format loosely
follows [Keep a Changelog](https://keepachangelog.com/) — no version
numbers, since this project doesn't tag releases; entries are grouped
instead.

## [Unreleased]

- Adopted `@tabler/icons-astro` site-wide, replacing the hand-drawn inline
  SVGs in `BackLink`, `Header`'s `⌘K` hint, `Section`'s CTA chevron, and
  Command Center's theme icons. `nav-link` (`global.css`) now bakes in
  `inline-flex items-center gap-2` so icon+label rows using it don't need
  to repeat that layout. `BackLink` takes its label via a slot/children
  now instead of a `label` prop (e.g. `<BackLink href="/notes">Notes</BackLink>`).
- Fixed Command Center's theme toggle: the sun/moon icons never actually
  switched. Root cause: Tailwind's preflight sets `svg { display: block }`
  as author CSS, which beats the browser's own `[hidden] { display: none }`
  UA rule regardless of specificity — the same root cause as the earlier
  dialog-always-open bug. Toggling the `.hidden` *class* instead of the
  native `hidden` property fixed it.
- Command Center redesign: dropped the "Navigation"/"Browse" section
  labels and the border between them in favor of one flat list with a
  gap between the two groups; added a Navigation group driven by
  `siteConfig.navigation` (previously only Browse was there); replaced
  the always-visible `→` with a chevron that only reveals on hover or
  keyboard-active; unboxed the `⌘K`/footer keycaps (plain text, no
  border/background); the theme toggle is now a full-width action row
  matching the list rows instead of a small isolated icon button; reduced
  padding throughout.

## Prior history

- Added `BackLink` (`src/components/BackLink.astro`) — a small, generic
  "back" link, extracted from the browse pages' hand-written back link.
  Used on every page except the homepage: `/about`/`/now`/`/colophon`/
  `/intro` and `/posts`/`/notes`/`/browse`/`/social` back to Home,
  post/note detail pages back to their listing, browse dimension/value
  pages back to their parent level, and `/404` back to Home.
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
