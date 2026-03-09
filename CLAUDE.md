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

- **`src/pages/index.astro`** — Single page that composes all sections
- **`src/layouts/BaseLayout.astro`** — HTML shell, imports global CSS, mounts Nav + Footer
- **`src/components/`** — One file per section: `Hero`, `About`, `Stats`, `Experience`, `Contact`, `Nav`, `Footer`, `TypedText`, `SocialLinks`
- **`src/data/content.ts`** — **Single source of truth for all personal content.** Edit this file to update name, bio, experience, stats, social links, etc.
- **`src/styles/global.css`** — Tailwind v4 CSS-first config via `@theme`. Custom CSS utilities (`fade-up`, `dot-grid`, `glass`, `chip`, `gradient-text`).
- **`src/assets/chameera.jpg`** — Profile photo (Astro optimizes to WebP at build time)
- **`public/`** — Static assets (favicon, apple-touch-icon)
- **`.github/workflows/deploy.yml`** — CI/CD: builds on push to `main`, deploys to GitHub Pages via `actions/deploy-pages@v4`

## Content Updates

Edit **`src/data/content.ts`** only:
- `personal` — name, email, location, bio paragraphs
- `typedRoles` — array of strings for the typing animation in the hero
- `socialLinks` — GitHub / LinkedIn / Stack Overflow URLs and SVG icons
- `stats` — counter values (years exp, certs, SO rep)
- `experience` — timeline items (jobs, education, publications)

## Design System

- **Always dark** — `--color-bg: #0a0a0f`, `--color-accent: #60a5fa`
- **Fonts** — Inter (body) + JetBrains Mono (labels, counters)
- **Animations** — `IntersectionObserver` + `.fade-up` CSS class; counter animation via `requestAnimationFrame`
- **No external libraries** — all interactivity is custom vanilla JS inside `.astro` files

## Deployment

Pushing to `main` automatically triggers the GitHub Actions workflow.
GitHub Pages source must be set to **"GitHub Actions"** in the repo settings (Settings → Pages → Source).
