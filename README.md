# personal-blog

Builds and deploys [amitkul.in](https://amitkul.in) from two sources:

- **[Tiny](https://github.com/thelocalhoststudio/tiny)**, the Astro theme, at the release tag in [`TINY_VERSION`](./TINY_VERSION)
- **[personal-blog-content](https://github.com/ak0r/personal-blog-content)**, the Obsidian vault, as the `content/` submodule

This repo holds no site code and no content. See [ARCHITECTURE.md](./ARCHITECTURE.md) for how the pieces fit.

## Prerequisites

- Node.js >= 22.12.0
- pnpm 9
- git, and `rsync` only for `TINY_SRC` (below)

## Local preview

```sh
pnpm dev
```

This fetches the pinned Tiny release into `template/` and runs it against your vault directly, so unpublished edits show up as you save. The vault defaults to `/mnt/d/my-data/notes/personal-blog-content` (WSL); point elsewhere with `BLOG_VAULT=/path/to/vault pnpm dev`.

To try unreleased Tiny work, copy a local checkout in place of the tag:

```sh
TINY_SRC=~/devhome/tiny pnpm dev
```

## Production build

```sh
git submodule update --init content
pnpm build          # output: template/dist
```

`template/` is generated and gitignored; never edit it.

## Cloudflare Pages

| Setting | Value |
|---|---|
| Build command | `pnpm build` |
| Output directory | `template/dist` |
| `NODE_VERSION` | `22.12.0` |
| `SITE_URL` | `https://amitkul.in` |

## Publishing

- **Content**: push the vault with a commit message that starts with `[sync]`. The content repo dispatches `vault-sync` to this repo, [fetch-content.yml](.github/workflows/fetch-content.yml) moves the submodule to that commit, and Cloudflare rebuilds. Pushes without `[sync]` are stored but not published.
- **Preview**: save on the content repo's `preview` branch, for example in Pages CMS. [preview-content.yml](.github/workflows/preview-content.yml) puts that content on this repo's `preview` branch, and Cloudflare builds a branch preview. The Publish button in Pages CMS merges it and publishes.
- **Tiny**: automatic. Once a day, [update-tiny.yml](.github/workflows/update-tiny.yml) looks for a newer Tiny release, builds the site with it and, if the build passes, updates `TINY_VERSION` on `main`. To update at once, run it from the Actions tab. If the build fails, the live site stays on its current version.
- **By hand**: `git submodule update --remote content && git add content && git commit`, or run the workflow from the Actions tab.
