# Showcase

## Overview
A dark-themed, visually elegant portfolio site for showcasing applications. Built as a static site with Astro 7, TypeScript 7, and Tailwind CSS 4. Adding a new app is as simple as adding an entry to `src/data/apps.ts`.

## Project Structure
```
src/
  pages/index.astro         - Main portfolio page
  pages/404.astro           - Not found page
  layouts/BaseLayout.astro  - Shared HTML shell
  components/
    HeroSection.astro       - Hero with gradient accents
    AppGrid.astro           - Filterable grid of app cards with category tabs
    AppCard.astro           - Individual app card with accent colors
    Footer.astro            - Footer with social links
  data/apps.ts              - App list
  styles/global.css         - Tailwind layers and design tokens
public/images/              - App screenshots
```

## Adding a New App
Add an object to the `apps` array in `src/data/apps.ts` with:
- `id`, `name`, `tagline`, `description`, `category`
- `imageUrl` (path to an image in `public/images/`)
- `liveUrl`, `repoUrl` (optional external links)
- `techStack` (array of technologies)
- `accentColor` (purple, cyan, pink, green, orange, blue)
- `featured` (boolean), `sortOrder` (integer)

## Running
Requires Node.js 26 LTS (see `.nvmrc`) and pnpm 12 (pinned via `packageManager`).

```sh
pnpm install
pnpm dev          # dev server
pnpm build        # static build to dist/
pnpm preview      # serve the build
pnpm check        # typecheck
```

## Secret scanning
Commits and pushes are checked with [TruffleHog](https://github.com/trufflesecurity/trufflehog)
(`scripts/check-exposure.py`). The pre-commit hook scans the staged index plus
all parent history; the pre-push hook scans everything reachable from the
pushed commit. Both also block private files such as `.env`, keys, and `.local/`.

Install TruffleHog, then enable the hooks once per clone:

```sh
sh scripts/install-hooks.sh
```
