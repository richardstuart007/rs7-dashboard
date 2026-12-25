# PLAN_github-rachael-card — rs7-dashboard

## Title
Add a GitHub Rachael card to the owner page

## Plan
- [x] `src/config/apps.ts`: add "GitHub Rachael" (https://github.com/rstu746) to the "Other" box on /owner, straight after GitHub, with a "?" description
- [x] Type-check with npx tsc --noEmit

## Changes
### src/config/apps.ts
- New "GitHub Rachael" card in the "Other" group, between GitHub and Cloudflare

## Testing
- [ ] Open /owner: the Other box shows Host Vercel, GitHub, GitHub Rachael, Cloudflare, in that order
- [ ] Click GitHub Rachael and confirm it opens https://github.com/rstu746 in a new tab
- [ ] Open its "?" popup and confirm the description and full link show
