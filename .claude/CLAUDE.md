# rs7-dashboard — Claude guidance

## Purpose

Central launchpad hub linking to all sub-projects. The public page shows production app links. The dev-only `/owner` section shows all environments (production, dev localhost, other) with real-time port status and one-click dev server startup via Windows Terminal.

## No database

This project has no database and no tables. `POSTGRES_URL` is not set. `write_Logging` falls back to console automatically. Do not add database calls or schema.

## Running locally

```
npm run locallocal   # port 4000
```

## Routes

| Route | Access | Purpose |
|---|---|---|
| `/` | Public | Grid of production app cards (Bridge School, Bridge Tracker, Chess) |
| `/privacy/[app]` | Public | Static app privacy policy pages (e.g. `/privacy/bridge-quiz`), linked from app stores — slugs must never change |
| `/owner` | Dev only | All apps by category — port status + Start buttons for dev servers |
| `/owner/logging` | Dev only | OwnerTableLogging panel from rs7-shared |

The `/owner` layout redirects to `/` if `NEXT_PUBLIC_APPENV_ISDEV` is not `'true'`.

## Key files

| File | Purpose |
|---|---|
| `src/config/apps.ts` | Central app registry — all app configs with URLs, ports, project paths, and dev variants |
| `src/config/privacyPolicies.ts` | Privacy policy registry — add one entry per app to publish a new `/privacy/<slug>` page; set `privacySlug` on the app in `apps.ts` for a card popup link |
| `src/components/PrivacyPolicyContent.tsx` | Policy body shared by the `/privacy/[app]` page and the AppCard MyPopup |
| `src/components/AppCard.tsx` | Reusable card with optional help modal; supports compact mode |
| `src/app/layout.tsx` | Renders rs7-shared's `DevLayoutHeader` (DB location badge and Owner link) when dev only |
| `src/app/actions/devServer.ts` | Server actions: `startDevServer()` opens Windows Terminal tab; `checkPort()` polls a port via socket |

## Environment variables

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_APPENV_ISDEV` | `'true'` to show DevHeader and enable /owner routes |
| `POSTGRES_DATABASE_LOCATION` | Display label shown in DevHeader (e.g. `"local"`) — no DB connection, display only |
| `NEXT_PUBLIC_*_URL` | URLs for each app (Bridge School, Bridge Tracker, Chess, Vercel, GitHub, Cloudflare) |

## Production

| Item | Value |
|---|---|
| Vercel project | `rs7-dashboard` — https://rs7-dashboard.vercel.app |
| GitHub repo | `richardstuart007/rs7-dashboard` (public), production branch `main` — every push to main deploys |
| Old repo | `richardstuart007/richard-dashboard` — disconnected from Vercel 2026-12-15; pushes there no longer deploy |
| Database | None |
| Crons | None (`vercel.json` holds only `"git"`) |
| Env files | `.env.locallocal` (local dev, `npm run locallocal`) and `.env.localprod` (production values, kept for Import .env into Vercel — no `localprod` script). Both git-ignored |

Production env vars (Vercel → Settings → Environment Variables, Production):

| Name | Value |
|---|---|
| NEXT_PUBLIC_BRIDGE_SCHOOL_URL | https://rs7-bridgeschool.vercel.app/ |
| NEXT_PUBLIC_BRIDGE_TRACKER_URL | https://rs7-bridge-tracker.vercel.app/ |
| NEXT_PUBLIC_CHESS_ANALYSIS_URL | https://rs7-chess.vercel.app/ |
| NEXT_PUBLIC_HOST_VERCEL_URL | https://vercel.com/richardstuart007s-projects |
| NEXT_PUBLIC_GITHUB_URL | https://github.com/ |
| NEXT_PUBLIC_CLOUDFLARE_URL | https://dash.cloudflare.com/login |
| POSTGRES_DATABASE_LOCATION | prod |

Local-only: `NEXT_PUBLIC_APPENV_ISDEV=true` (unset in Vercel, so `/owner` and the dev header are off in production).

- The app URLs have no hardcoded fallback in `apps.ts` — an env var that is missing or misnamed gives a card with no link. `NEXT_PUBLIC_*` values are baked in at build time: after changing one in Vercel, Redeploy.

## Project conventions

- No database — do not add `POSTGRES_URL` or any `table_*` calls
- App registry is in `src/config/apps.ts` — all URL and port config lives there
- Dev server startup uses Windows Terminal (`wt` command) — Windows-specific, intentional
- Port polling uses a 500 ms socket timeout via `checkPort()`
