# Architecture

| Repo | Owns | Changes |
|---|---|---|
| **tiny** (theme) | Astro app, schema (`src/content.config.ts`), styles | released as tags |
| **personal-blog-content** (content) | Markdown, images, `site/config.md`, `site/custom.css` | near-daily |
| **personal-blog** (this repo) | Tiny pin, content pin, build scripts, deploy workflow | rarely |

## What lives where

- **Tiny is pinned, not copied.** `TINY_VERSION` names a release tag. `scripts/fetch-tiny.sh` shallow-clones that tag into `template/` at build time; nothing from Tiny is committed here. A Tiny release reaches the site only when the tag in `TINY_VERSION` changes, which `update-tiny.yml` does daily once the site builds with the new release.
- **Content is a submodule.** `content/` points at a commit of personal-blog-content. This repo records which commit is live, never the files.
- **No symlinks.** Tiny reads content from wherever `CONTENT_DIR` points: the submodule in production (`scripts/build.sh`), the vault itself locally (`scripts/dev.sh`).
- **Site settings belong to content.** `site/config.md` (Tiny's config) and `site/custom.css` (styles added after Tiny's, in no cascade layer, so they win) travel with the vault.

## The content contract

Tiny's schema is the contract; its docs (`src/content/docs/content-structure.md` and `configuration.md` in the Tiny repo) describe it. Custom fields go under `meta:` and become Browse dimensions through `browse.dimensions` in `site/config.md`. Unknown top-level keys are dropped silently, so a field that doesn't show up has usually been left outside `meta`.

## Deployment flow

```
vault push with [sync] ──▶ repository_dispatch (vault-sync)
                                   │
                                   ▼
                    fetch-content.yml (this repo)
                      git submodule update --remote content
                      commit + push if the pointer moved
                                   │
                                   ▼
          Cloudflare Pages builds main: pnpm build
            → fetch Tiny @ TINY_VERSION → CONTENT_DIR=content → template/dist
```

Previews work the same way on a separate branch. A push to the content repo's `preview` branch dispatches `vault-preview`, and `preview-content.yml` force-pushes this repo's `preview` branch: main plus that content commit. Cloudflare builds it at `preview.amitkul.pages.dev`. Don't commit to `preview` here; every run replaces it.

Cloudflare settings live in its dashboard (see README), not in this repo.

## Runbook: updating Tiny

`update-tiny.yml` does this daily without a review. To hold the site on a version, disable that workflow in the Actions tab.

By hand, for example to go back a version (disable the workflow first, or it updates again the next day):

1. Change the tag in `TINY_VERSION` on a branch.
2. Read Tiny's CHANGELOG for that release; adjust content only if it asks.
3. Check the Cloudflare branch preview: home, a Marathi and an English post, `/browse`, a series, search.
4. Merge.

To try unreleased Tiny work locally, run `TINY_SRC=/path/to/tiny pnpm dev`.

## Runbook: the build failed or the site is empty

1. `content/site/config.md` missing → the submodule wasn't checked out; `git submodule update --init content`.
2. Schema error → a post's frontmatter doesn't match Tiny's schema; the build log names the file and field.
3. Wrong content → `git submodule status content` shows the pinned commit; compare with the vault's `git log`.
