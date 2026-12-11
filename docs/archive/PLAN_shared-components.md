# PLAN_shared-components — rs7-dashboard

## Title
Replace raw native controls with rs7-shared components

## Plan

| file:line | raw control now | replacement |
|---|---|---|
| src/app/owner/page.tsx:97 | `<button>` link-styled app name, `onClick` openInVSCode, `hover:underline`, colour `app.color ?? '#2563eb'` | `MyButton` + link overrideClass (transparent, no padding, hover underline), `text-sm font-medium`, same onClick, per-app colour kept via `style` |
| src/app/owner/page.tsx:107 | `<button>` link-styled project path, `onClick` openInExplorer, `text-blue-600 hover:underline` | `MyButton` + link overrideClass, `text-blue-600`, same onClick |

Update 2026-12-11 (user): rs7-shared is NOT changing — no link-style MyButton variant. Use the
existing MyButton with overrideClass. The #reinstall and CONSUMING_PROJECTS.md STOP steps are dropped.

- [x] ~~#reinstall~~ — dropped (rs7-shared not changing)
- [x] ~~Read CONSUMING_PROJECTS.md for link-style MyButton~~ — dropped; existing MyButton + overrideClass used
- [x] Replace both raw `<button>`s in src/app/owner/page.tsx; behaviour and colours unchanged
- [x] npx tsc --noEmit clean
- [x] User tests the owner page (STOP) — all tests passed 2026-12-11

## Changes
- src/app/owner/page.tsx — added module-level `linkButtonClass` (shared link look) plus
  `appNameLinkClass` (+ `text-sm font-medium`) and `projectPathLinkClass` (+ `text-blue-600`).
  The app-name `<button>` (VS Code) and project-path `<button>` (Explorer) are now `MyButton` with
  those overrideClasses. The app colour is computed above the JSX as `appColor = app.color ?? '#2563eb'`
  and passed via `style`, which beats MyButton's default `text-white`.
- npx tsc --noEmit: clean.

## Testing
- [x] Open /owner → Localhost table: each app name looks like a coloured link (its own app colour, or blue #2563eb with no colour set), no button background or padding, underlined on hover
- [x] Click each app name → the project opens in VS Code
- [x] Each project path looks like a small blue link, underlined on hover
- [x] Click each project path → the folder opens in Windows Explorer
- [x] Row height and alignment look the same as before (no taller rows, no centred or shifted text)
