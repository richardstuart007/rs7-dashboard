# PLAN_rs7-env-localprod — rs7-dashboard

## Title
rs7-env-localprod — add .env.localprod holding the production env vars, for importing into Vercel

## Plan
- [x] Create .env.localprod (git-ignored) with the 7 production vars: the 6 NEXT_PUBLIC_* URLs (live rs7 values) + POSTGRES_DATABASE_LOCATION=prod; NEXT_PUBLIC_APPENV_ISDEV not set. No localprod script in package.json (user did not ask for one)
- [x] User: Vercel → Settings → Environment Variables → Import .env (or paste into Key), Production ticked; delete the old vars that lack the NEXT_PUBLIC_ prefix; Redeploy
- [x] User: confirm (2026-12-15: links work) the Bridge School / Bridge Tracker / Chess cards open their apps on https://rs7-dashboard.vercel.app
- [x] Carry-over from PLAN_rs7-production: list Settings → Domains and agree any redirects() for old names (P7b) — SKIPPED at user's request 2026-12-15 (not checked; no redirects added); add "## Production" section to .claude/CLAUDE.md (P8) — done

## Changes
### .env.localprod (new, git-ignored by `.env*`)
- Production env vars for rs7-dashboard, used to import into Vercel. Cause: the Vercel vars had been entered without the NEXT_PUBLIC_ prefix, so the app cards rendered with no href once the hardcoded fallback URLs were removed (PLAN_rs7-production)

### .claude/CLAUDE.md
- New "## Production" section (P8 carry-over): Vercel project + URL, repo, old repo no longer deploys, no DB/crons, env files, production env var names and values, local-only vars, build-time NEXT_PUBLIC_ note

## Testing
- [ ] Vercel → Environment Variables shows the 6 NEXT_PUBLIC_* vars + POSTGRES_DATABASE_LOCATION for Production, and no un-prefixed copies
- [ ] After Redeploy, https://rs7-dashboard.vercel.app: Bridge School → rs7-bridgeschool, Bridge Tracker → rs7-bridge-tracker, Chess → rs7-chess
