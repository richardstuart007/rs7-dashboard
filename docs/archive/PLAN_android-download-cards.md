# Android Download cards, and Android Test moved off the home page

## Title
Add Bridge Tracker and Chess to the home page Android Download panel; move Android Test to an unlisted page

## Plan
- [x] Add Bridge Tracker and Chess `androidDownload` cards to `src/config/apps.ts`, after the Bridge Quiz Android card
- [x] Remove both cards from the project's outstanding items
- [x] Type-check
- [x] Move the Android Test panel from the home page to a new unlisted `/android-test` page (noindex, no login)
- [x] Link to `/android-test` from the `/owner` Production box
- [x] Type-check and build
- [x] `/owner` "RS7 Android Test" link opens in the same tab instead of a new one (privacy policy links keep opening a new tab)

Agreed: the cards go in before the first releases exist. Until each release is published, its link returns "Not Found".

## Changes
### src/config/apps.ts
- Added Bridge Tracker and Chess Android Download cards, linking to the latest release APK of `rs7-bridge-tracker-native` and `rs7-chess-native`
- `androidTest` comment now names the `/android-test` page
### src/app/android-test/page.tsx
- New unlisted page showing the Android Test panel, reusing `HomeSection` and the same cards; asks search engines not to list it
### src/app/page.tsx
- Removed the Android Test panel so users don't see the test builds
### src/app/owner/page.tsx
- Production box links to `/android-test`, alongside the privacy policy links; it opens in the same tab, the privacy policy links still open a new one
### Project notes (not committed)
- Cleared the two outstanding items, as both cards are now in place; route list updated

`npx tsc --noEmit` and `npm run build` pass.

## Testing
- [ ] Open `/` and confirm the green Android Download panel shows Bridge School, Bridge Quiz, Bridge Tracker and Chess, in that order
- [ ] On `/`, confirm the Android Test panel is gone and the Website and iPhone panels are unchanged
- [ ] Open `/android-test` and confirm the purple panel shows all four test apps
- [ ] Open `/owner` and confirm the Production box has an "RS7 Android Test" link that opens that page in the same tab, and Back returns to `/owner`
- [ ] On `/owner`, confirm the privacy policy link still opens in a new tab
- [ ] Once deployed, open https://rs7-dashboard.vercel.app/android-test on your phone, bookmark it and install a test app
- [ ] Open the help on the two new cards and confirm the descriptions read correctly
- [ ] Once each release is published, click its card and confirm the APK downloads ("Not Found" until then)
