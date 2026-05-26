# Magazine Starter

A minimal Next.js starter for a paper-feel digital magazine. Markdown files as
the content source. No CMS, no API, no service to provision.

## What you get

- App Router, static site generation, Next.js latest
- One reading surface, always light, paper background, one measure for every
  body of text
- Drop cap on the first paragraph of each piece
- Pull quotes with a left rule, captioned figures, an editorial colophon
- Serif body in system Times, sans in Inter via `next/font`
- Build-time markdown loader (~100 lines) with a small block parser

No Tailwind. No design system. No external services.

## Quick start

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`. The starter ships with one sample issue at
`/welcome` that walks you through the conventions.

## Adding an issue

1. Drop a markdown file into `src/content/magazine/`. The filename does not
   need to match the slug, but matching them keeps things tidy.
2. Put any images into `public/magazine/` and reference them by URL.
3. Commit and push. The next deploy carries the new issue.

### Frontmatter

```yaml
---
slug: my-issue            # required, becomes the URL
category: Essay           # required, the small colored eyebrow
issue: 2                  # required, integer, used for sort order
title: My Title           # required
subtitle: My Subtitle     # required
hook: One sentence pull.  # required, shown on the index card
summary: Longer summary.  # required, fallback when the issue is in outline
created: 2026-06-15       # required, ISO date
status: final             # required: final, drafting, or outline

byline: By Alf            # optional
coverImage: /magazine/my-cover.png   # optional
coverDescription: ...     # optional, alt text for the cover
colophon: ...             # optional, footer credit line
---
```

### Body markdown

- `## ` → section heading
- regular paragraphs (multi-line joins on space, blank line separates blocks)
- `> ` → pull quote (set off with a left rule)
- `![alt](src)` → image with caption from the alt text

That is the whole format.

## Customising

Open `src/styles/magazine.css`. Everything readable lives there.

- **Colors.** Edit the `--paper`, `--ink`, `--ink-accent`, and `--rule` values
  inside `.MagazineSurface`. Defaults are warm off-white paper and near-black
  ink with a blue accent.
- **Reading width.** Change `--measure` (default `38rem`). Every body of text
  on the page binds to it, so one tweak retunes the whole surface.
- **Serif body.** Edit `--font-display` in `src/styles/globals.css`. Defaults
  to system Times so the starter has no font dependency.
- **Sans.** Edit the `next/font/google` import in `src/app/layout.tsx`. Inter
  by default.

## Deploying

Static export friendly. Works on Vercel, Netlify, Cloudflare Pages, GitHub
Pages, any static host. On Vercel: `vercel --prod` from the project root.

## Why not a CMS?

For a solo-authored magazine with a handful of issues a year, a CMS adds more
operating surface than it saves. Markdown files in git give you version
history, diffs in PRs, your editor of choice, and zero infrastructure. If you
ever outgrow that, swap the loader for a Sanity or Contentful client. The
pages do not care where the issues come from.

## License

MIT. See `LICENSE`.
