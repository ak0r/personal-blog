## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

If you change a markdown-processing plugin (`src/plugins/satteri.ts`,
`src/plugins/satteri-gallery.ts`, or the `markdown.processor` config in
`astro.config.mjs`) and the output doesn't reflect your change on rebuild,
clear the content cache before concluding the fix didn't work:

```
rm -rf .astro node_modules/.astro/data-store.json node_modules/.astro/assets
```

Astro's content layer caches rendered markdown output keyed by source-file
content, not by processor logic — editing a `.ts` plugin file doesn't
invalidate it.

## Command Center

`src/components/CommandCenter.astro` (a native `<dialog>`, rendered once
from `BaseLayout.astro`) is the site's `Cmd/Ctrl+K` search + browse
palette — Pagefind's own UI Components handle search
(`pagefind-input`/`pagefind-results`/etc., already loaded in
`BaseLayout.astro`'s `<head>`), the Browse list is config-driven from
`siteConfig.browse.dimensions`. Any element anywhere can open it just by
carrying a `data-command-center-trigger` attribute — no wiring needed.

Dark/light theme lives in `src/utils/theme.ts` (state, persistence,
system-preference tracking, the `data-theme`/`data-pf-theme`/`.dark`
attributes/class it sets) plus a small `is:inline` bootstrap script in
`BaseLayout.astro`'s `<head>` that applies the theme before first paint —
the inline script can't import `theme.ts` (inline scripts can't do ES
module imports), so the two intentionally duplicate a few lines of logic;
don't try to de-duplicate them into one without re-solving the FOUC
problem the inline half exists for.

## Content architecture

Content lives in `src/content/{posts,notes,pages}/` plus one site-config
markdown file at `src/content/site/config.md` (frontmatter = config, body =
in-file documentation). The full frontmatter schema,
file-layout rules (flat vs. nested posts, image path resolution, cover
images, galleries), supported markdown syntax (wikilinks, callouts,
highlights, directives), the browse-dimension system, and known gotchas
(e.g. nested posts can get a doubled URL segment if their frontmatter
`slug` matches their own directory name) are documented in
[CONTENT_CONTRACT.md](./CONTENT_CONTRACT.md) — read it before adding
schema fields, new content-collection loaders, or touching the
`src/plugins/satteri*.ts` files. Keep it in sync with
`src/content.config.ts` when either changes.

## Changelog

`CHANGELOG.md` tracks notable changes (no version numbers — this project
doesn't tag releases). Add an entry under `## [Unreleased]` when you make
a change worth calling out (new feature, behavior change, notable fix) —
don't bother for pure typo/formatting fixes.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
