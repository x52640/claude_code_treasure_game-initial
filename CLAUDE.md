# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm install       # install dependencies
npm run dev       # start both Vite (port 3000) and Express API server (port 3001) concurrently
npm run server    # start API server only (tsx watch)
npm run build     # build to build/ directory
```

No test runner or linter is configured.

## Architecture

This is a full-stack React + TypeScript app: a Vite SPA for the frontend and an Express + SQLite backend for auth and score persistence.

### Frontend (`src/`)

**Game logic** lives entirely in `src/App.tsx`:
- **State**: `boxes: Box[]` (3 chests), `score: number`, `gameEnded: boolean`
- **Flow**: `initializeGame()` randomly assigns treasure to one box → user clicks boxes → `openBox(boxId)` resolves clicks → game ends when treasure is found or all boxes opened
- **Scoring**: Treasure = +$100, Skeleton = -$50
- **Animations**: Uses `motion` (from `motion/react`, a Framer Motion fork) for chest-flip animations (`rotateY 180deg`)
- **Score saving**: On game end, if a JWT token is present, calls `scoresApi.save()` via a `useEffect`

**Auth flow** (`src/context/AuthContext.tsx`):
- `AuthProvider` wraps the app; persists JWT to `localStorage` under `auth_token`
- Three states: logged-in user, guest (`isGuest`), or unauthenticated (shows login prompt)
- `useAuth()` hook provides `user`, `token`, `login`, `logout`, `continueAsGuest`

**Components**:
- `src/components/layout/Header.tsx` — top bar with auth state, score history button, logout
- `src/components/auth/` — `AuthDialog`, `LoginForm`, `SignupForm`
- `src/components/scores/` — `ScoreHistoryDialog`, `ScoreHistoryTable`
- `src/components/ui/` — 60+ pre-built Radix UI wrappers (shadcn-style). Use these for any new UI.

**API client** (`src/lib/api.ts`): thin fetch wrapper hitting `/api/*`; `authApi` (signup/login/me) and `scoresApi` (save/history).

### Backend (`server/`)

Express server on port 3001, proxied via Vite dev server to `/api`:
- `server/db.ts` — initializes SQLite (`data/game.db`) with `users` and `scores` tables
- `server/auth.ts` — `/api/auth/signup`, `/api/auth/login`, `/api/auth/me`; passwords hashed with bcryptjs, sessions via JWT
- `server/scores.ts` — `/api/scores` POST (save) and GET (history), protected by JWT middleware
- `server/middleware.ts` — JWT verification middleware

### Styling

- Tailwind CSS with custom design tokens defined in `src/index.css` and `src/styles/globals.css`
- Path alias: `@` → `./src`

### Assets

- `src/assets/` — treasure chest images (closed, opened, opened with skeleton), key icon
- `src/audios/` — `chest_open.mp3` (treasure found), `chest_open_with_evil_laugh.mp3` (skeleton found)
