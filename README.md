# Showcase

## Overview
A dark-themed, visually elegant portfolio/distribution site for showcasing applications. Built with React + TypeScript, Tailwind CSS, and shadcn/ui components. Designed to be easily extensible — adding a new app is as simple as inserting a row in the database.

## Architecture
- **Frontend**: React 18 + TypeScript, Tailwind CSS, shadcn/ui, Framer Motion
- **Backend**: Express.js, Drizzle ORM, PostgreSQL
- **Routing**: wouter (client), Express (server)
- **State**: TanStack React Query

## Project Structure
```
client/src/
  pages/Home.tsx         - Main portfolio page
  components/
    HeroSection.tsx      - Animated hero with gradient accents
    AppGrid.tsx          - Filterable grid of app cards with category tabs
    AppCard.tsx          - Individual app card with accent colors
    Footer.tsx           - Footer with social links
shared/
  schema.ts              - Drizzle schema for apps table
server/
  db.ts                  - Database connection
  storage.ts             - Storage interface & DatabaseStorage implementation
  seed.ts                - Seeds database with sample apps
  routes.ts              - API routes (/api/apps)
```

## Adding a New App
Insert a new row into the `apps` table with:
- `name`, `tagline`, `description`, `category`
- `imageUrl` (path to image in client/public/images/)
- `liveUrl`, `repoUrl` (optional external links)
- `techStack` (text array of technologies)
- `accentColor` (purple, cyan, pink, green, orange, blue)
- `featured` (boolean), `sortOrder` (integer)

## Design Tokens
- Dark theme enforced via `class="dark"` on `<html>`
- Primary accent: violet/purple (265 85% 62%)
- Font: Inter (sans), Playfair Display (serif), JetBrains Mono (mono)
- Card colors use subtle elevation against deep dark backgrounds

## Running
Requires Node.js 20+ and PostgreSQL.

```sh
npm install
cp .env.example .env   # then set DATABASE_URL
export $(grep -v '^#' .env | xargs)
npm run db:push        # sync the Drizzle schema to PostgreSQL
npm run dev            # full-stack dev server on http://localhost:5000
```

For production: `npm run build && npm start`.

## Secret scanning
Commits and pushes are checked with [TruffleHog](https://github.com/trufflesecurity/trufflehog)
(`scripts/check-exposure.py`). The pre-commit hook scans the staged index plus
all parent history; the pre-push hook scans everything reachable from the
pushed commit. Both also block private files such as `.env`, keys, and `.local/`.

Install TruffleHog, then enable the hooks once per clone:

```sh
sh scripts/install-hooks.sh
```
