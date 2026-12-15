# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Portfolio website for Chameera Rupasinghe, hosted on GitHub Pages at `chameerar.github.io`. Built with **Astro 5** + **Tailwind CSS v4**, deployed via GitHub Actions.

## Development

```bash
npm run dev      # Start dev server at localhost:4321
npm run build    # Build to dist/
npm run preview  # Preview the build locally
```

## Architecture

- **`src/pages/index.astro`** — The only page. Composes the sections in order: `Hero` → `About` → `Work` → `Experience` → `Contact`. Adding/removing/reordering a section is done here.
- **`src/layouts/BaseLayout.astro`** — HTML shell. Imports global CSS, mounts `Nav` + `Footer`, sets SEO/Open Graph meta from `personal`, and runs the inline pre-paint theme script (reads `localStorage.theme`, falls back to `prefers-color-scheme`) plus the global `IntersectionObserver` that drives `.fade-up` reveals.
- **`src/components/`** — One `.astro` file per section/widget. `Nav` owns the theme toggle and active-section highlighting. `SocialLinks` is shared by Hero/Contact.
- **`src/data/content.ts`** — **Single source of truth for all personal content.** Components import named exports from here; edit this file for content changes rather than touching markup.
- **`src/styles/global.css`** — Tailwind v4 CSS-first config via `@theme`. Custom utilities (`fade-up`, `delay-*`, `dot-grid`, `glass`, `gradient-text`). Theme tokens are CSS variables; dark is the default and `html[data-theme="light"]` overrides them (several utilities have explicit light-theme variants here).
- **`src/assets/chameera.jpg`** — Profile photo (Astro optimizes to WebP at build time)
- **`public/`** — Static assets served as-is (favicon, apple-touch-icon, `og-image.png` link preview, `Chameera_Rupasinghe_CV.pdf`, `robots.txt`, `sitemap.xml`)
- **`.github/workflows/deploy.yml`** — CI/CD: builds on push to `main`, deploys to GitHub Pages via `actions/deploy-pages@v4`

## Content Updates

Edit **`src/data/content.ts`** only. Named exports (several are typed via `Project` / `Contribution` / `Article` / `TimelineItem` interfaces in the same file):
- `personal` — name, title, hero tagline, email, location, degree, bio paragraphs, github/linkedin URLs, CV path
- `socialLinks` — GitHub / LinkedIn / X (Twitter) / Medium; each entry carries its SVG icon as an inline string
- `projects`, `contributions`, `articles` — list data for the Work section (`articles` is a short selection, not the full list)
- `experience` — timeline items (`type: 'job' | 'teaching' | 'education' | 'publication'`), with a `description`, `highlights` bullets, or both

## Design System

- **Dual theme** — dark (default) and light, switched via the `data-theme` attribute on `<html>`. Toggle button lives in `Nav` and persists to `localStorage`. All colors flow through CSS variables (`--color-bg`, `--color-accent`, etc.) defined in `global.css`; never hardcode hex values in components.
- **Fonts** — Inter (body) + JetBrains Mono (labels, mono accents), loaded via Google Fonts `@import` at the top of `global.css`
- **Animations** — `IntersectionObserver` + `.fade-up` (with optional `.delay-*` stagger classes). Disabled for `prefers-reduced-motion`; content stays visible without JS
- **No external runtime libraries** — all interactivity is custom vanilla JS inside `<script>` blocks in `.astro` files

## Deployment

Pushing to `main` automatically triggers the GitHub Actions workflow.
GitHub Pages source must be set to **"GitHub Actions"** in the repo settings (Settings → Pages → Source).
