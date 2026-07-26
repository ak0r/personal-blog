# Astrordinary

A field-notebook blog built on Astro 7, content collections, and Tailwind CSS v4. Content lives as Markdown/MDX and is meant to be edited from an Obsidian vault, but any editor works.

## Content model

```text
src/content/
├── posts/          longer essays  (src/pages/posts/[...slug].astro)
├── notes/          short entries  (src/pages/notes/[...slug].astro)
├── pages/          standalone pages (about, now, colophon, ...)
└── site/
    └── config.md  site identity, navigation, and browse dimensions
```

Posts and notes share a `category`, `tags`, and a free-form `meta` object.
Any key you add under `meta` (e.g. `trip`, `place`) becomes a browsable
dimension automatically — configure it under `browse.dimensions` in
`config.md`. `/browse/` lists every configured dimension; `/browse/<slug>/`
lists its values; `/browse/<slug>/<value>/` lists the matching posts and
notes. Every post/note detail page also cross-links its own values back into
`/browse/...` via a "related" block.

Site-wide settings (title, author, navigation, hero text, browse dimensions)
are defined in `src/site.config.ts` as defaults and overridden per-deployment
in `src/content/site/config.md`'s frontmatter — only override what you
need. `config.md`'s body isn't read by the site — it's in-file
documentation for each field, meant to be edited alongside the rest of the
Obsidian vault.

Full frontmatter schemas, file-layout conventions (flat vs. nested posts,
image resolution, cover images, galleries), and known gotchas: see
[CONTENT_CONTRACT.md](./CONTENT_CONTRACT.md).

## Beyond posts and notes

- **`Cmd/Ctrl+K`** opens a Command Center (`src/components/CommandCenter.astro`)
  — search (via Pagefind), a config-driven Browse list, and a dark/light
  theme toggle.
- **`/social`** — an editorial identity page driven by `siteConfig.social`,
  not a generic link list. See the `social`/`author.handle` fields in
  `config.md`.
- **`/og/...`** — every post, note, page, and browse route gets a
  generated OG image at build time (`src/pages/og/[...path].png.ts`).
- **`/404`** — custom not-found page.

## Development

```sh
astro dev --background   # start the dev server in the background
astro dev stop            # stop it
astro dev status          # check if it's running
astro dev logs            # tail its output
```

```sh
astro build     # build to ./dist/
astro preview   # preview the production build locally
```

## Before you publish

- `src/content/site/config.md` — replace the `# ← replace` placeholders (title, author, url, social links).
- `astro.config.mjs` — set `site` to your real domain.
- `src/content/pages/` and `src/content/posts|notes/` — replace the sample content with your own.

## Learn more

[Astro documentation](https://docs.astro.build) · [CHANGELOG.md](./CHANGELOG.md) for what's shipped so far.
