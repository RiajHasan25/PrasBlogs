# Pra'sBlogs

A content-first personal blog and portfolio by **Riaj Hasan Pranto**. Built with Astro 7, React 19 islands, Tailwind CSS v4, Markdown/MDX and an optional Express + MongoDB REST API.

## Features

- Responsive home, blog, article, about, projects and contact pages.
- Astro Content Collections with Zod validation; Markdown and MDX authoring, including Bangla and English sample posts.
- Static generation, dynamic article routes and pagination (`/blog/page/2/`).
- React islands: instant search, likes, newsletter, contact form and theme toggle component.
- Per-page metadata, canonical URLs, Open Graph, Twitter cards, Article JSON-LD and an `astro:assets` optimized image example.
- Sitemap, RSS feed, robots.txt, semantic HTML and keyboard focus styles.
- Optional Express REST API with Mongoose models and in-memory fallback when MongoDB is unavailable.
- GitHub Pages workflow included.

## Requirements

- Node.js 22.12 or newer.
- npm 10 or newer recommended.
- MongoDB is optional for the static website and local API fallback.

## How to run

```bash
npm install
cp .env.example .env
npm run dev
```

Open the local URL printed by Astro (normally `http://localhost:4321`). The website can be built without starting MongoDB:

```bash
npm run build
npm run preview
```

### Run the optional API

In a second terminal:

```bash
cd server
cp ../.env.example .env
npm install
npm run dev
```

Set `PUBLIC_API_URL=http://localhost:5000/api` in the root `.env` and restart Astro. If `MONGODB_URI` is omitted or MongoDB is unavailable, the API uses in-memory fallback storage. That fallback is for development/demo use only; data is lost when the process restarts. For production, configure MongoDB and deploy the API separately (for example, a Node host or container platform). GitHub Pages hosts only the static frontend; it cannot run the Express server.

## How to add a blog post

1. Create `src/content/blog/my-new-article.md` or `.mdx`.
2. Add frontmatter matching the collection schema:

```yaml
---
title: "A useful article title"
description: "A clear summary that explains what the reader will learn."
pubDate: 2026-12-18
author: "Riaj Hasan Pranto"
category: "Astro"
tags: [Astro, JavaScript]
featured: false
cover: "/images/blog-cover.svg"
coverAlt: "Describe the actual image"
lang: "en"
---

Write the article here. Use Markdown headings, lists and fenced code blocks.
```

3. Put local cover images in `public/images/` and reference them with a leading `/images/...` path. The UI applies Astro's `BASE_URL` when rendering public assets.
4. Run `npm run build` to validate the content schema and generated routes.

## Routes

- `/` Home
- `/blog/` Blog listing
- `/blog/[slug]/` Article details
- `/blog/page/2/` Additional listing pages when there are enough posts
- `/categories/[category]/` Category archives
- `/tags/[tag]/` Tag archives
- `/about/`, `/projects/`, `/contact/`
- `/rss.xml`, `/sitemap-index.xml`, `/robots.txt`

## GitHub Pages deployment

This repository is preconfigured for the requested project site:

- `site: https://riajhasan25.github.io`
- `base: /`

1. Create a GitHub repository named `prasblogs` under `riajhasan25`.
2. Push this project to the `main` branch.
3. In GitHub, open **Settings → Pages** and set the source to **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` builds `dist/` and publishes it on every push to `main`.
5. The expected URL is `https://riajhasan25.github.io/prasblogs/`.

If you rename the repository, update `base` in `astro.config.mjs`. If deploying to a root domain, use `base: "/"` (or omit it) and update `site`.

## Vercel deployment

1. Import the repository into Vercel.
2. Framework preset: **Astro**.
3. Build command: `npm run build`.
4. Output directory: `dist`.
5. For a root-domain deployment, remove/change the GitHub Pages `base` value and set `site` to the Vercel domain. Add any required environment variables in Project Settings.

## Netlify deployment

1. Import the repository into Netlify.
2. Build command: `npm run build`.
3. Publish directory: `dist`.
4. For a root-domain deployment, update `site` and `base` in `astro.config.mjs`.

## REST API

Base URL: `http://localhost:5000/api`

- `GET /posts`
- `GET /posts/:slug/likes`
- `POST /posts/:slug/like`
- `POST /newsletter` with `{ "email": "reader@example.com" }`
- `POST /contact` with `{ "name": "...", "email": "...", "subject": "...", "message": "..." }`
- `GET /health`

The contact endpoint validates and stores messages; it does not send email. Connect a transactional email provider before relying on it for production inquiries. Add rate limiting, abuse protection and monitoring before exposing the API publicly.

## Environment variables

See `.env.example`. `PUBLIC_` variables are exposed to browser code and must never contain secrets. Server-only variables do not use the `PUBLIC_` prefix. `astro:env` declares type-safe client/server access in `astro.config.mjs`.

## Notes about content and backend

Astro Content Collections are the source of truth for the statically generated blog. The Express API is an optional companion for dynamic interactions (likes, newsletter and contact submissions); it does not automatically publish MongoDB posts into the static blog. To make CMS-managed posts appear on the site, implement a build-time content loader or a separate authenticated publishing workflow.

## License

Personal portfolio starter. Customize the content, links and deployment settings before publishing.
