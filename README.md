# WatchOrNot

**Discover. Review. Discuss. Decide.**

WatchOrNot is a full-stack movie discovery and community review platform:
browse real movie data from TMDB, rate and review films, keep a watchlist and
discuss movies with other fans.

> **Status:** Stage 3 of 10 — homepage and movie discovery. See [Development plan](#development-plan).

## Tech stack

| Layer    | Technologies |
|----------|--------------|
| Frontend | React 19, TypeScript, Vite, Tailwind CSS v4, shadcn/ui, Lucide React, React Router, Axios |
| Backend  | Python 3.13, Django 6.1, Django REST Framework, django-cors-headers, django-environ |
| Database | PostgreSQL (via `DATABASE_URL`); SQLite fallback for local development |
| External | TMDB API (server-side only) |

## Project structure

```
WatchOrNot/
├── frontend/              React + TypeScript + Vite app
│   ├── src/
│   │   ├── assets/brand/  Logo (original + transparent web mark)
│   │   ├── components/
│   │   │   ├── ui/        shadcn/ui primitives (button, badge, input, sheet…)
│   │   │   ├── brand/     Logo and emblem
│   │   │   ├── layout/    Root layout, navbar, mobile menu, search bar, footer
│   │   │   ├── common/    Empty, error, loading states; page and section headers
│   │   │   └── movie/     Movie card, grid, skeleton, rating badge, poster fallback
│   │   ├── hooks/         Reusable React hooks
│   │   ├── lib/           Config and utilities
│   │   ├── pages/         Route-level pages
│   │   ├── routes/        Router configuration
│   │   ├── services/      API clients (Axios)
│   │   └── types/         Shared TypeScript types
│   └── .env.example
├── backend/               Django + DRF API
│   ├── apps/
│   │   ├── core/          Health check and shared utilities
│   │   └── movies/        TMDB proxy: discovery lists, genres, discover filters
│   ├── config/
│   │   ├── settings/      base.py, dev.py, prod.py
│   │   └── urls.py        All API routes under /api/
│   ├── requirements.txt
│   └── .env.example
└── CLAUDE.md              Project instructions
```

## Design system

A dark, cinematic theme built from the logo. Tokens live in
`frontend/src/index.css`.

| Token | Value | Use |
|-------|-------|-----|
| `brand-gold` | `#FDCF46` | Ratings, gradient start |
| `brand-amber` | `#F8A828` | **Primary** — buttons, links, focus rings |
| `brand-orange` | `#E7731B` | Gradient, glows |
| `brand-ember` | `#CE5716` | Gradient end |
| `brand-rust` | `#8A3106` | Deep accent |
| `background` / `surface-1…3` | warm near-black → charcoal | Page and layered surfaces |

- **Fonts:** Outfit (headings), Geist (body), both self-hosted via Fontsource.
- **Utilities:** `container-page`, `bg-brand-gradient`, `text-brand-gradient`, `bg-spotlight`, `animate-fade-up`.
- **Living style guide:** run the dev server and open <http://localhost:5173/design>
  (development builds only).

## Prerequisites

- Node.js 22+ and npm
- Python 3.12+
- PostgreSQL 15+ (optional until Stage 5 — SQLite is used if `DATABASE_URL` is empty)
- A TMDB API key (v3 key or v4 read token) — needed for movie data

## Getting started

### 1. Backend

```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env     # then edit .env (set DJANGO_SECRET_KEY)
python manage.py runserver
```

The API runs at <http://localhost:8000/api/>. Check it with
<http://localhost:8000/api/health/>.

### API endpoints

All movie data comes from TMDB through the backend, so the key never reaches the browser.

| Endpoint | Query parameters |
|----------|------------------|
| `GET /api/health/` | — |
| `GET /api/movies/featured/` | — (top 5 trending today with backdrops; cached 24 h) |
| `GET /api/movies/trending/` | `window` = `day` \| `week` (default), `page` |
| `GET /api/movies/popular/` | `page` |
| `GET /api/movies/upcoming/` | `page` (only films not yet released anywhere, most anticipated first) |
| `GET /api/movies/discover/` | `sort` = `popular` \| `top_rated` \| `newest` \| `oldest`, `genre`, `year`, `min_rating` (1–9), `page` (1–500) |
| `GET /api/genres/` | — |

Errors: `400` for invalid parameters, `502` if TMDB fails or can't be reached, `503` if no key is configured.

> **TMDB blocked by your ISP?** Some providers (e.g. Jio in India) block
> `api.themoviedb.org` at the DNS level, which makes every movie request time out
> with a 502. Switch your DNS to 1.1.1.1 or 8.8.8.8 and restart the backend.

> Database migrations are intentionally **not** run yet: the custom User model
> is introduced in Stage 5/6 and must exist before the first migration.

### 2. Frontend

```powershell
cd frontend
npm install
Copy-Item .env.example .env.local
npm run dev
```

The app runs at <http://localhost:5173> and shows whether it can reach the API.

## Environment variables

**Backend (`backend/.env`)**

| Variable | Purpose |
|----------|---------|
| `DJANGO_SECRET_KEY` | Django secret key (required in production) |
| `DJANGO_DEBUG` | `True` for local development |
| `DJANGO_ALLOWED_HOSTS` | Comma-separated host names |
| `DATABASE_URL` | PostgreSQL URL; empty = local SQLite |
| `CORS_ALLOWED_ORIGINS` | Frontend origins allowed to call the API |
| `TMDB_API_KEY` | TMDB key — backend only, never exposed to the browser |

**Frontend (`frontend/.env.local`)**

| Variable | Purpose |
|----------|---------|
| `VITE_API_BASE_URL` | Base URL of the Django API |

Everything prefixed `VITE_` is bundled into the browser build, so secrets never go there.

## Scripts

| Where | Command | What it does |
|-------|---------|--------------|
| backend | `python manage.py runserver` | Start the API (dev settings) |
| backend | `python manage.py test apps` | Run backend tests |
| backend | `python manage.py check --deploy --settings=config.settings.prod` | Production config check |
| frontend | `npm run dev` | Start the dev server |
| frontend | `npm run build` | Type-check and build for production |
| frontend | `npm run lint` | Lint with oxlint |

## Development plan

1. ✅ Project foundation and environment setup
2. ✅ Frontend design system and UI
3. ✅ Homepage and movie discovery
4. TMDB API integration
5. Backend and database architecture
6. Authentication and user profiles
7. Movie reviews and rating system
8. Watchlist and community features
9. Integration, testing and optimization
10. Deployment and final polish
