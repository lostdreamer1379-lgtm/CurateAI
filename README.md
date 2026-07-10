# CurateAI

**Your Personal AI Tool Vault.**

CurateAI is a premium, single-purpose web app for saving AI tools the moment you
find them. Paste a URL, pick a category, done — in under 10 seconds. Everything
lives in a beautifully organized, searchable library styled after Apple, Linear,
Arc, and Raycast: AMOLED black, liquid glass, purple ambient glow, and motion that
never feels gratuitous.

![CurateAI](public/og-image.png)

---

## Features

- **Add to Vault in seconds** — paste a URL and CurateAI resolves a favicon,
  domain, and best-guess name client-side (no server scraping, no CORS issues,
  no fake data)
- **Categories** — organize tools into folders; create new categories on the fly
  from a glass modal with a 10-swatch accent-color picker
- **AI Library** — folders expand accordion-style with siblings dimming and
  blurring so focus stays on what's open
- **Instant search** — filters by name, domain, notes, and category as you type,
  with matched text highlighted; swaps folders for a flat result grid,
  Spotlight-style
- **Five sort modes** — Newest, Oldest, Alphabetical A–Z, Alphabetical Z–A,
  Recently Added
- **Edit & delete** — update a tool's category, description, or notes from a
  glass modal; delete with a confirmation step and optimistic UI removal
- **Toasts, empty states, loading skeletons** — every async action has a clear,
  animated outcome; nothing pops in or disappears abruptly
- **Installable PWA** — add CurateAI to your home screen or dock; the app shell
  loads even when you're briefly offline
- **Fully keyboard accessible** — every dropdown, modal, and form field supports
  Tab/Shift+Tab, Escape, and Enter, with visible focus states throughout
- **Error boundary + offline banner** — the app never crashes to a blank screen,
  and lets you know when writes will fail due to a lost connection

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | React 18 + TypeScript (strict, no `any`) |
| Build tool | Vite 5 |
| Styling | Tailwind CSS (custom AMOLED/glass design tokens) |
| Animation | Framer Motion |
| Routing | React Router 6 |
| Data fetching | TanStack Query 5 |
| Forms & validation | React Hook Form + Zod |
| Backend | Supabase (Postgres + RLS, no auth yet — see Roadmap) |
| Icons | lucide-react |
| PWA | vite-plugin-pwa (Workbox) |

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up Supabase

1. Create a free project at [supabase.com](https://supabase.com).
2. In the SQL Editor, run the migrations in `supabase/migrations/` **in order**:
   - `0001_init.sql` — creates `categories` and `tools`, enables Row Level
     Security, and seeds nine default categories
   - `0002_add_default_categories.sql` — adds `Audio` and `Other`
3. In your Supabase project, go to **Settings → API** and copy the **Project
   URL** and **anon public key**.

### 3. Configure environment variables

```bash
cp .env.example .env
```

Fill in the two values:

```bash
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key
```

### 4. Run the dev server

```bash
npm run dev
```

Open the printed local URL — you should see the Home page and be able to save
your first tool immediately.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Type-check (`tsc -b`) and build for production |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint with zero warnings allowed |
| `npm run format` | Format the codebase with Prettier |

## Folder Structure

```
src/
  components/
    ui/         # Generic primitives: GlassCard, GlassButton, GlassInput,
                #   GlassDropdown, GlassModal, Toast, LoadingSpinner
    layout/     # Navbar, InstallButton
    home/       # Greeting, AddToolForm, NotesInput, UrlPreview, CreateCategoryModal
    library/    # LibraryHeader, CategoryFolder, ToolCard, EditToolModal,
                #   DeleteConfirmationModal, empty/loading states, search + sort
    shared/     # AuroraBackground, PageTransition, ErrorBoundary, OfflineBanner
  layouts/      # AppLayout — the shell every route renders inside
  hooks/        # useCategories, useTools (TanStack Query), useToast,
                #   useOnlineStatus, useInstallPrompt
  utils/        # url.ts, search.ts, sort.ts, date.ts, greeting.ts, validation.ts
  services/     # categoryService.ts, toolService.ts — the ONLY files that call Supabase
  lib/          # supabase client, cn(), typed AppError
  types/        # domain types (Tool, Category, ...) + Supabase database types
  constants/    # theme tokens, routes, category icon map
  animations/   # shared Framer Motion variants (page transitions, stagger, modal spring)
  pages/        # HomePage, LibraryPage — lazy-loaded route entry points
supabase/
  migrations/   # SQL schema, RLS policies, and seed data, applied in order
public/         # icons, manifest, robots.txt, sitemap.xml, OG image
```

**Architectural rule:** components and pages never call Supabase directly.
Everything goes through `src/services/**`, which returns typed domain objects
and throws a typed `AppError` (`NOT_FOUND` / `VALIDATION` / `NETWORK` /
`UNKNOWN`) that the UI can branch on.

## Deployment (Vercel)

1. Push this repository to GitHub.
2. Import it into [Vercel](https://vercel.com/new).
3. Add the two environment variables from `.env.example` in the Vercel project
   settings (**Settings → Environment Variables**).
4. Deploy — `vercel.json` is already configured with the SPA rewrite React
   Router needs and long-lived cache headers for hashed assets. No manual
   post-clone changes are required.

**Pre-deploy checklist**

- [ ] Supabase migrations applied to your project
- [ ] `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` set in Vercel
- [ ] `npm run build` passes locally with zero TypeScript errors
- [ ] `npm run lint` passes with zero warnings
- [ ] Replace the placeholder domain (`curateai.app`) in `index.html`,
      `public/robots.txt`, and `public/sitemap.xml` with your real deployment URL

## Roadmap

CurateAI's architecture was built to absorb these without a rewrite:

- Authentication (the schema and RLS policies are already structured so
  swapping "anyone" policies for `auth.uid()`-scoped ones is a policy change,
  not a migration)
- Favorites, tags, and multi-category tools
- Export / import (JSON, browser bookmarks)
- A browser extension for one-click saving from any tab
- AI-suggested categories based on a tool's description
- Usage tracking and a real "Recently Opened" sort
- Light theme

## License

Personal portfolio project — no license specified.
