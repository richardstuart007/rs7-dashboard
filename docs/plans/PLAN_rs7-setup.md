# PLAN_rs7-setup — rs7-dashboard

## Title
rs7 setup — turn the fresh copy of richard-dashboard into the new rs7-dashboard project

## Plan
- [x] 3) Git and GitHub — set up now (git init, GitHub repo, origin set). Nothing is committed or pushed until step 10.
  - Check gh is signed in as richardstuart007, and whether the repo already exists (if it does, skip gh repo create and only check origin points at it):
    gh auth status
    gh repo view richardstuart007/rs7-dashboard
  - Then:
    git init -b main
    gh repo create richardstuart007/rs7-dashboard --private --source . --remote origin
    git remote -v
  - Don't commit before step 10. If git add was run early (before step 5), step 10's git add -A brings the staged files up to date.
- [x] 4) Databases & .env
  - No database in this project — no CREATE DATABASE.
  - .env.locallocal: if any of POSTGRES_USER=, POSTGRES_HOST=, POSTGRES_PASSWORD= or POSTGRES_DATABASE= are present, delete them.
  - POSTGRES_DATABASE_LOCATION=local is set although there is no database: list it as a "decide" item in step 5.
- [x] 5) Update the shared references
  - Read-only audit first: table of every reference to nextjs-shared, C:\claude\github, old project names, old repos (richardstuart007/richard-dashboard etc.), *.vercel.app addresses, and environment variables in the .env files. "decide" where unclear. Include:
    - the NEXT_PUBLIC_*_URL links to the other apps in .env.locallocal (may still point at the old apps; the rs7 apps aren't live on Vercel yet)
    - POSTGRES_DATABASE_LOCATION with no database
    - the top-level files continue.md, scratch.html and README.md (keep, move or delete)
  - The agreed changes are added to this plan, then #code:
    - nextjs-shared → rs7-shared: imports, package.json dependency ("rs7-shared": "github:richardstuart007/rs7-shared"), next.config transpilePackages, Tailwind @source / content paths, comments
    - rs7-shared has exactly the same file layout as nextjs-shared — file paths inside it just get the prefix swapped (nextjs-shared/... → rs7-shared/...); no need to re-check them after install
    - package.json "name" → rs7-dashboard
    - .claude/CLAUDE.md: title, references and paths updated; delete the "## Outstanding items" section
    - C:\claude\github paths → C:\claude\rs7 (or removed). "GitHub" meaning the remote host stays.
    - comments naming old projects updated
  - Agree each "decide" item (old project history, old URLs or redirects, references to old plans or docs, environment variables nothing uses) before it is changed.
  - [x] Audit done (read-only) — findings below
  - [x] Decide items agreed (D1–D7) — user agreed all as proposed; D7 = delete README.md
  - [x] Agreed changes made

  #### Audit — fixed changes (already covered by the step text)
  | File | Reference | Change |
  |---|---|---|
  | package.json | "name": "richard-dashboard" | → rs7-dashboard |
  | package.json | "nextjs-shared": "github:richardstuart007/nextjs-shared" | → "rs7-shared": "github:richardstuart007/rs7-shared" |
  | next.config.mjs | transpilePackages: ['nextjs-shared'] | → ['rs7-shared'] |
  | src/app/globals.css | @source "../../node_modules/nextjs-shared/src" | → rs7-shared |
  | src/app/layout.tsx | nextjs-shared/DevLayoutHeader | → rs7-shared/... |
  | src/app/owner/layout.tsx | nextjs-shared/OwnerLayout | → rs7-shared/... |
  | src/app/owner/logging/page.tsx | nextjs-shared/OwnerTableLogging | → rs7-shared/... |
  | src/app/owner/page.tsx | nextjs-shared/MyButton, nextjs-shared/MyBox | → rs7-shared/... |
  | src/components/AppCard.tsx | nextjs-shared/MyPopup, nextjs-shared/MyButton | → rs7-shared/... |
  | src/components/HomeSection.tsx | nextjs-shared/MyBox | → rs7-shared/... |
  | src/app/actions/devServer.ts | comments: "richard-dashboard's" ×2 | → rs7-dashboard's |
  | src/lib/constants.ts | header comment "for richard-dashboard" | → rs7-dashboard |
  | .claude/CLAUDE.md | title "richard-dashboard", "/owner/logging … from nextjs-shared" | → rs7-dashboard, rs7-shared. No "## Outstanding items" section exists — nothing to delete |

  #### Audit — decide items
  - D1. /owner dev launcher points at the OLD projects: LOCAL_REPOS_PATH = C:\claude\github (src/lib/constants.ts), apps.ts projectPath/githubRepo use old folder/repo names (next-bridgeschool, bridgeschool-native, bridgequiz-native, next-bridge, chess, richard-dashboard, next-dbadmin, nextjs-shared, infostore), and the 12 scripts\*.bat launchers (filename = folder name + variant; line 1 = cd /d C:\claude\github\<old>). Proposed: switch all to rs7 — LOCAL_REPOS_PATH → C:\claude\rs7, folders/repos → rs7 names, .bat files renamed (e.g. chess-locallocal.bat → rs7-chess-locallocal.bat) with cd path updated; apps.ts comment "e.g. C:\claude\github\chess" → C:\claude\rs7\rs7-chess. (Not all rs7 folders exist yet — rs7-dbadmin, the two -native ones — their Start/Explorer buttons fail until they do.)
  - D2. Android APK download URLs (apps.ts) point at github.com/richardstuart007/bridgeschool-native and bridgequiz-native releases. Proposed: keep the old URLs (they are the live downloads; the rs7 repos have no releases yet).
  - D3. Production URLs — .env.locallocal NEXT_PUBLIC_BRIDGE_SCHOOL_URL / _DEV_URL / BRIDGE_TRACKER_URL / CHESS_ANALYSIS_URL and the matching apps.ts fallbacks are already rs7-bridgeschool / rs7-bridgeschool-dev / rs7-bridge / rs7-chess .vercel.app (the current live apps), plus vercelProject fields. Proposed: no change now. Note rs7-bridge vs the new project name rs7-bridge-tracker — revisit at the Vercel step. HOST_VERCEL / GITHUB / CLOUDFLARE URLs: no change.
  - D4. POSTGRES_DATABASE_LOCATION=local — not unused: src/app/layout.tsx passes it to DevLayoutHeader as the DB-location badge. Proposed: keep.
  - D5. continue.md — "Next-Bridge Project Context" for Continue AI/Ollama, belongs to another project. Proposed: delete.
  - D6. scratch.html — a draft copy of the Bridge Tracker description already in apps.ts (gitignored). Proposed: delete.
  - D7. README.md — stale (/admin route, npm run dev, port 3000, adminOnly/env() fields that no longer exist, "richard-dashboard"). Proposed: delete (CLAUDE.md covers it) — or replace with a short rs7-dashboard README.
  - Also noticed: .claude/CLAUDE.md lists src/components/DevHeader.tsx, which doesn't exist (header comes from the shared DevLayoutHeader). Proposed: correct that row while editing CLAUDE.md.
- [x] 6) Project .gitignore
  - Replace the project's .gitignore with project-specific patterns only, plus .env* as a backstop:
    # Project-specific ignores only — common patterns in ~/.claude/shared/gitignore_global
    # .env* repeated here as a backstop: the global file is on Google Drive and is silently skipped if Drive isn't available
    .env*
  - Remove every line the global file already covers (.vercel, node_modules, .next, AGENTS.md, ...) and any .env variant such as .env*.local.
  - Add any genuinely project-specific pattern below the backstop line.
  - AGENTS.md is ignored by the global file. If it is already tracked, untrack it:
    git rm --cached AGENTS.md
- [x] 7) Replace .env with .env.locallocal (Claude runs this itself, after step 5, without asking)
    Copy-Item .env.locallocal .env -Force
  - Check they are identical (no output means identical) and report the result:
    Compare-Object (Get-Content .env) (Get-Content .env.locallocal)
  - Leave .env like this through step 10.
- [x] 8) #reinstall
  - Run the skill: deletes node_modules / .next / package-lock.json, npm install (fetches rs7-shared from the private GitHub repo), tsc, build.
  - Run the skill's "force a fresh git-ref resolution" step for rs7-shared instead of nextjs-shared, then confirm the installed commit matches the latest rs7-shared commit on GitHub.
- [x] 9) Test locally (user tested and continued)
  - User runs locallocal only (port 4000).
  - Pages styled correctly, every card/link on the dashboard opens, /owner loads.
- [x] 10) #commit
  - First check no secrets will be committed. Every .env file must be listed as ignored, and none may appear in the status list — if one does, stop and fix it before #commit:
    git check-ignore .env .env.locallocal
    git status --short
  - Then #commit: type-check and build, patch version bump, the first commit (everything, git add -A), push to GitHub (first push sets the upstream — push.autoSetupRemote is on), then this plan moved to docs/archive and that move committed and pushed too.
  - Check the commit is on GitHub:
    git log --oneline -3
    git status -sb

## Changes
### Git / GitHub (step 3)
- gh auth confirmed: signed in as richardstuart007 (scopes gist, read:org, repo, workflow)
- Repo richardstuart007/rs7-dashboard did not exist — created it (private)
- git init -b main; origin = https://github.com/richardstuart007/rs7-dashboard.git (fetch + push)
- Nothing staged or committed (that waits for step 10)

### .env.locallocal (step 4)
- No change: none of POSTGRES_USER / POSTGRES_HOST / POSTGRES_PASSWORD / POSTGRES_DATABASE present (checked .env too)
- Only POSTGRES_ variable is POSTGRES_DATABASE_LOCATION=local — carried to step 5 as a "decide" item
- No database to create

### Shared references (step 5)
#### package.json
- "name" richard-dashboard → rs7-dashboard
- dependency "nextjs-shared": "github:richardstuart007/nextjs-shared" → "rs7-shared": "github:richardstuart007/rs7-shared"
#### next.config.mjs
- transpilePackages ['nextjs-shared'] → ['rs7-shared']
#### src/app/globals.css
- @source node_modules/nextjs-shared/src → node_modules/rs7-shared/src
#### src/app/layout.tsx, src/app/owner/layout.tsx, src/app/owner/logging/page.tsx, src/app/owner/page.tsx, src/components/AppCard.tsx, src/components/HomeSection.tsx
- Imports nextjs-shared/... → rs7-shared/...
#### src/app/actions/devServer.ts
- Comments "richard-dashboard's" → "rs7-dashboard's" (×2)
#### src/lib/constants.ts
- LOCAL_REPOS_PATH C:\claude\github → C:\claude\rs7 (D1); header comment project name → rs7-dashboard
#### src/config/apps.ts
- projectPath/githubRepo → rs7 names (D1): next-bridgeschool → rs7-bridgeschool, bridgeschool-native → rs7-bridgeschool-native, bridgequiz-native → rs7-bridgequiz-native, next-bridge → rs7-bridge-tracker, chess → rs7-chess, richard-dashboard → rs7-dashboard, next-dbadmin → rs7-dbadmin, nextjs-shared → rs7-shared, infostore → rs7-infostore
- buildProjectPath header example → C:\claude\rs7\rs7-chess
- Unchanged by agreement: APK download URLs on the old -native repos (D2); rs7-*.vercel.app URLs and vercelProject fields (D3)
#### scripts\*.bat (12 files)
- Renamed old-folder → rs7-folder (e.g. chess-locallocal.bat → rs7-chess-locallocal.bat, next-bridge-localprod.bat → rs7-bridge-tracker-localprod.bat, nextjs-shared-locallocal.bat → rs7-shared-locallocal.bat); line 1 now cd /d C:\claude\rs7\<rs7-folder> (D1). Line endings LF as before.
#### .claude/CLAUDE.md
- Title → rs7-dashboard; "from nextjs-shared" → rs7-shared; non-existent src/components/DevHeader.tsx row replaced with src/app/layout.tsx (renders rs7-shared DevLayoutHeader). No "## Outstanding items" section existed.
#### .env.locallocal
- No change (D3 URLs kept; D4 POSTGRES_DATABASE_LOCATION kept — used by the DevLayoutHeader badge)
#### Deleted
- continue.md (D5 — other project's Continue AI context), scratch.html (D6 — draft copy of apps.ts text), README.md (D7 — stale)

### .gitignore (step 6)
- Replaced with the header pointing at ~/.claude/shared/gitignore_global plus the .env* backstop only
- Removed: old header (~/.gitignore_global), !.env.example (no such file; would un-ignore an .env file), scratch.html (file deleted in step 5)
- No project-specific patterns needed
- git check-ignore confirms .env and .env.locallocal are ignored by .gitignore:3
- AGENTS.md: not present and not tracked — no git rm --cached needed

### .env (step 7)
- Copy-Item .env.locallocal .env -Force; Compare-Object gave no output — files identical

### #reinstall (step 8)
- Leaked-env check clean (NODE_ENV and __NEXT_PROCESSED_ENV empty)
- node_modules / package-lock.json / .next were not present (excluded from the copy)
- npm install --legacy-peer-deps: 74 packages added, 0 vulnerabilities; new package-lock.json generated
- Forced rs7-shared git-ref resolution: rs7-shared 2.1.99 @ commit 592f70e2 — matches latest rs7-shared main on GitHub (592f70e2eb5d, "Archive completed plan files")
- npx tsc --noEmit: pass
- npm run build: pass — routes /, /owner, /owner/logging, /privacy/bridge-quiz

### Commit (step 10)
- Secrets check: git check-ignore lists .env and .env.locallocal; no .env file in git status
- tsc + build pass; package.json version 1.0.19 → 1.0.20
- First commit (git add -A) pushed to origin/main

## Testing
- [ ] / — pages styled correctly; every production card/link opens (incl. the two APK downloads)
- [ ] /owner loads; Explorer / VS Code buttons open the C:\claude\rs7\rs7-* folders
- [ ] /owner Start button opens a Windows Terminal tab in C:\claude\rs7\<project>
- [ ] /owner/logging and /privacy/bridge-quiz load
