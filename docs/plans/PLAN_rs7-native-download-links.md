# PLAN_rs7-native-download-links — rs7-dashboard

## Title
Update the Android download links for the two rs7 native apps, plus a public privacy policy page for rs7 Bridge Quiz

## Inventory — every place in the dashboard that links to a native app

| # | Where | Field | Old | New |
|---|---|---|---|---|
| 1 | src/config/apps.ts:51 (Android card "Bridge School") | url | https://github.com/richardstuart007/bridgeschool-native/releases/latest/download/AndroidBridgeschool.apk | https://github.com/richardstuart007/rs7-bridgeschool-native/releases/latest/download/rs7BridgeSchool.apk |
| 2 | src/config/apps.ts:61 (Android card "Bridge Quiz") | url | https://github.com/richardstuart007/bridgequiz-native/releases/latest/download/AndroidBridgequiz.apk | https://github.com/richardstuart007/rs7-bridgequiz-native/releases/latest/download/rs7BridgeQuiz.apk |
| 3 | src/config/privacyPolicies.ts:28 (/privacy/bridge-quiz, also the card's "Privacy policy" popup) | policy text | "Bridge Quiz", last updated 29 November 2026 | text from rs7-bridgequiz-native/docs/store/privacy-policy.md ("rs7 Bridge Quiz", 17 December 2026) |

Both Android cards already exist, so no new card is needed. Already correct, no change:
githubRepo / projectPath on both cards (already rs7-bridgeschool-native / rs7-bridgequiz-native).

The privacy page already exists at /privacy/bridge-quiz. The new text differs from the current
entry only in the app name ("Bridge Quiz" → "rs7 Bridge Quiz", 4 places) and the date.

## Decisions (agreed 2026-12-17)
- A. Rename the two Android cards: "Bridge School" → "rs7 Bridge School", "Bridge Quiz" → "rs7 Bridge Quiz". The website "Bridge School" card (apps.ts:29) is not a download card and keeps its name.
- B. Update the existing /privacy/bridge-quiz page in place; slug "bridge-quiz" unchanged.

## Plan
Split agreed 2026-12-17: on #code the Quiz link returned 200 but the School link still returned 404, so the user chose to do the Quiz changes now and the School card after its release.

- [x] Gate (Quiz): rs7BridgeQuiz.apk link returns 200 (checked 2026-12-17)
- [x] Bridge Quiz card in apps.ts: url → new rs7 link (inventory row 2), name → "rs7 Bridge Quiz"
- [x] Update the bridge-quiz entry in privacyPolicies.ts in place: appName "rs7 Bridge Quiz", lastUpdated "17 December 2026", "Bridge Quiz" → "rs7 Bridge Quiz" in the intro, "Information we collect" and "Children" text; slug stays "bridge-quiz"
- [ ] Gate (School): user has run the first release in rs7-bridgeschool-native, and the rs7BridgeSchool.apk link returns 200
- [ ] Bridge School Android card in apps.ts: url → new rs7 link (inventory row 1), name → "rs7 Bridge School"

## Changes
### src/config/apps.ts
- Bridge Quiz Android card: url changed from the old bridgequiz-native/AndroidBridgequiz.apk release link to https://github.com/richardstuart007/rs7-bridgequiz-native/releases/latest/download/rs7BridgeQuiz.apk; name "Bridge Quiz" → "rs7 Bridge Quiz" (new rs7 app identity)

### src/config/privacyPolicies.ts
- bridge-quiz policy updated in place to match rs7-bridgequiz-native/docs/store/privacy-policy.md: appName "rs7 Bridge Quiz", lastUpdated "17 December 2026", app name changed to "rs7 Bridge Quiz" in the intro, "Information we collect" and "Children" text. Slug "bridge-quiz" unchanged, so the published URL stays the same

## Testing
- [ ] Open / and confirm the Android Download section shows "rs7 Bridge Quiz"; clicking it downloads rs7BridgeQuiz.apk
- [ ] Confirm the Bridge School Android card is unchanged (old name and link) until its release
- [ ] On the rs7 Bridge Quiz card, click "Privacy policy" and confirm the popup reads "rs7 Bridge Quiz — Privacy Policy", Last updated 17 December 2026
- [ ] Open /privacy/bridge-quiz and confirm the same text, with "rs7 Bridge Quiz" in the intro, "Information we collect" and "Children" sections, and the contact email at the bottom
