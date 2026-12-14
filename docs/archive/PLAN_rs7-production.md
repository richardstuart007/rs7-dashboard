# PLAN_rs7-production — rs7-dashboard

## Title
rs7-production — move rs7-dashboard onto its own production (Vercel relinked to richardstuart007/rs7-dashboard)

## Plan
- [x] P2) Ready check — git clean and pushed; env vars read by code vs `.env.locallocal` (flag missing, remove never-read); set NEXT_PUBLIC_BRIDGE_TRACKER_URL=https://rs7-bridge-tracker.vercel.app/ and check other app URLs; vercel.json has no crons
- [x] P2 STOP) NEXT_PUBLIC_BRIDGE_SCHOOL_DEV_URL (https://rs7-bridgeschool-dev.vercel.app/) — user decides: keep, repoint, or remove → user: REMOVE
- [x] P2a) Remove the "Bridge School Dev" card from src/config/apps.ts and NEXT_PUBLIC_BRIDGE_SCHOOL_DEV_URL from .env.locallocal
- [x] P2b) src/config/apps.ts — user: live URLs only. Remove the `?? "..."` fallback URL from all 6 env-driven links; vercelProject "rs7-bridge" → "rs7-bridge-tracker" (both Bridge Tracker entries)
- [x] P3) Production database: NONE — skipped (project has no database)
- [ ] P4 STOP) User: Vercel rs7-dashboard → Settings → Git → Disconnect richard-dashboard, Connect richardstuart007/rs7-dashboard, production branch main
- [x] P4) Give Production env var table (names + values) and list of Vercel vars no longer read, for the user to check/delete
- [x] P5) Crons: none — skipped
- [x] P6) Commit .env.locallocal only if tracked (it is git-ignored → nothing to commit); dictated empty commit + push to trigger deployment:
  git commit --allow-empty -m "Trigger first rs7 production deployment"
  git push
- [ ] P7 STOP) User tests production (site loads styled, app links, admin links, header badge, deployment source)
- [ ] P7b) List domains on the Vercel project; agree redirects() in next.config.mjs for any old name
- [ ] P8) Add "## Production" section to .claude/CLAUDE.md
- [ ] P9 STOP) Secrets check, then wait for user's #commit:
  git check-ignore .env .env.locallocal
  git status --short

## Changes
### P2 ready check (findings)
- git: working tree clean, main level with origin/main (no ahead/behind)
- vercel.json: only `"git": { "deploymentEnabled": true }` — no crons
- Env vars read by this app's code (src, next.config.mjs, scripts): NEXT_PUBLIC_APPENV_ISDEV, POSTGRES_DATABASE_LOCATION, NEXT_PUBLIC_BRIDGE_SCHOOL_URL, NEXT_PUBLIC_BRIDGE_SCHOOL_DEV_URL, NEXT_PUBLIC_BRIDGE_TRACKER_URL, NEXT_PUBLIC_CHESS_ANALYSIS_URL, NEXT_PUBLIC_HOST_VERCEL_URL, NEXT_PUBLIC_GITHUB_URL, NEXT_PUBLIC_CLOUDFLARE_URL (+ NODE_ENV, system)
- All 11 vars in .env.locallocal are read — none removed; none read-but-missing for this app
- rs7-shared also reads POSTGRES_URL / POSTGRES_URL1 / NEXT_PUBLIC_APPENV_DBHANDLER / NEXT_PUBLIC_APPENV_LOG_I / NEXT_PUBLIC_APPENV_LOG_D — DB/logging only; unset is correct here (no DB → write_logging falls back to console; LOG_I/D only suppress when 'false')
- App URLs: BRIDGE_SCHOOL and CHESS_ANALYSIS match the rs7 list

### P4/P6 (deployment)
- First Redeploy still built from the OLD repo richard-dashboard (Git not yet relinked); relink to rs7-dashboard to be confirmed from the new deployment's source
- Empty commit e4c3cb8 "Trigger first rs7 production deployment" pushed to rs7-dashboard (apps.ts changes not included — go with #commit)
- Production env vars set by user per the table (7 vars; BRIDGE_SCHOOL_DEV_URL deleted)

### .env.locallocal (git-ignored)
- NEXT_PUBLIC_BRIDGE_TRACKER_URL: https://rs7-bridge.vercel.app/ → https://rs7-bridge-tracker.vercel.app/
- Removed NEXT_PUBLIC_BRIDGE_SCHOOL_DEV_URL (user decision: remove the Bridge School Dev link)

### src/config/apps.ts
- Removed the "Bridge School Dev" production-category entry (owner-only card pointing at rs7-bridgeschool-dev.vercel.app — no such Vercel project). The only reader of NEXT_PUBLIC_BRIDGE_SCHOOL_DEV_URL, so that var is now unused everywhere (also to delete from Vercel at P4)
- Removed the hardcoded `?? "https://..."` fallback on all 6 env-driven urls (BRIDGE_SCHOOL, BRIDGE_TRACKER, CHESS_ANALYSIS, HOST_VERCEL, GITHUB, CLOUDFLARE) — user wants live values only; an unset var now gives a card with no link rather than a stale one (the tracker fallback still named the removed rs7-bridge.vercel.app). `url` is already optional in AppConfig
- vercelProject "rs7-bridge" → "rs7-bridge-tracker" on the production and dev Bridge Tracker entries — fixes the /owner Vercel dashboard links (project was renamed)

### Commit
- User asked Claude to run #commit itself (tsc + build run by Claude, both passed). Committed mid-plan: P4 relink confirmation, P7, P7b and P8 continue after the plan is archived; P8 records the outcome in .claude/CLAUDE.md

## Testing
- [ ] Vercel → Deployments: the deployment for this commit shows source richardstuart007/rs7-dashboard and is Ready
- [ ] https://rs7-dashboard.vercel.app loads, styled
- [ ] Bridge School → rs7-bridgeschool.vercel.app, Bridge Tracker → rs7-bridge-tracker.vercel.app, Chess → rs7-chess.vercel.app
- [ ] Header shows no dev badge / no Owner link in production
- [ ] Locally, /owner: no "Bridge School Dev" card; both Bridge Tracker cards' Vercel links open the rs7-bridge-tracker project
