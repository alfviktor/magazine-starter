---
slug: welcome
category: Welcome
issue: 1
title: A Quiet Magazine in Markdown
subtitle: A Starter for Considered Reading
hook: One markdown file per issue. No CMS. No service to provision.
summary: A short walkthrough of how this starter works, and how to add your own issue.
byline: By the Starter
coverImage: /magazine/welcome-cover.png
coverDescription: The starter's mark.
created: 2026-05-26
status: final
colophon: Magazine Starter. Open source under MIT. Set in Times and Inter.
---

## How This Works

Every issue is a markdown file in `src/content/magazine/`. The frontmatter holds metadata. The body holds the words. The pages render statically at build time. There is no API, no token, no service to provision.

You write, you commit, the next deploy carries the new issue.

> The simplest thing that could possibly work.

## Adding an Issue

Drop a new `.md` file into `src/content/magazine/`. Reference any images from `public/magazine/`. Commit. The build picks them up.

The frontmatter fields are: `slug`, `category`, `issue`, `title`, `subtitle`, `hook`, `summary`, `created`, `status`, and the optional `byline`, `coverImage`, `coverDescription`, `colophon`.

The body supports four block kinds. A `##` line is a section heading. A `>` line is a pull quote, set off with a left rule. An `![alt](src)` line is an image with a caption taken from the alt text. Everything else is a paragraph.

## Customising

The reading surface lives in `src/styles/magazine.css`. Every reading text shares one measure, set as `--measure` on `.MagazineSurface`. Adjust the paper and ink colors at the top of the file. Swap the serif by editing `--font-display` in `globals.css`. Swap the sans by editing the next/font import in `app/layout.tsx`.

The accent color, used for category labels, is `--ink-accent`. Pick anything that reads well on paper.
