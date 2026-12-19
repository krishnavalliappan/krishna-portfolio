# Writing

Each post is one MDX file in this directory. The file name is the URL slug:
`content/writing/my-post.mdx` is served at `/writing/my-post`.

## Front matter

```mdx
---
title: My post
summary: One or two sentences for the page description, RSS and link previews.
publishedAt: 2026-01-31
updatedAt: 2026-02-03 # optional
draft: true # optional, defaults to false
tags: [engineering]
image: /writing/my-post/cover.png # optional, link-preview image
---
```

## Workflow

1. Create a branch and add `content/writing/<slug>.mdx` with `draft: true`.
   Drafts render under `pnpm dev` but return 404 in production and are left out
   of the home page list, `/rss.xml` and `/sitemap.xml`.
2. Put images in `public/writing/<slug>/` and reference them as
   `/writing/<slug>/file.png`.
3. Set `draft: false`, open a PR, and review the post on the Vercel preview.
4. Merging the PR publishes the post.

Fenced code blocks are highlighted at build time with Shiki. The theme lives in
`src/content/code-theme.ts`.
