# chameerar.github.io

Personal portfolio website for [Chameera Rupasinghe](https://chameerar.github.io), built with Astro 5 and Tailwind CSS v4.

## Tech Stack

- [Astro 5](https://astro.build) — static site generator
- [Tailwind CSS v4](https://tailwindcss.com) — CSS-first configuration via `@theme`
- TypeScript — typed data layer
- No external UI libraries — all interactivity is custom vanilla JS

## Development

```bash
npm install
npm run dev       # dev server at localhost:4321
npm run build     # build to dist/
npm run preview   # preview the build
```

## Content Updates

All personal content lives in a single file: **`src/data/content.ts`**

Edit that file to update:
- Bio, location, contact details
- Hero tagline
- Social links
- GitHub projects and open source contributions
- Selected Medium articles
- Work experience and education timeline

## Deployment

Pushing to `main` triggers the GitHub Actions workflow (`.github/workflows/deploy.yml`), which builds the site and deploys to GitHub Pages automatically.

> GitHub Pages source must be set to **GitHub Actions** in repo Settings → Pages.
