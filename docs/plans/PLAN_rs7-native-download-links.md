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
- [x] Gate (School): user has run the first release in rs7-bridgeschool-native, and the rs7BridgeSchool.apk link returns 200 (checked 2026-12-22: 200; user confirmed this is the link to use)
- [x] Bridge School Android card in apps.ts: url → new rs7 link (inventory row 1). Name stays "Bridge School" (the RS7 prefix now comes from the brand step below; this replaces decision A's "rs7 Bridge School")

### RS7 brand prefix on the home page cards (agreed 2026-12-17)
Style: "RS7" in bold amber (text-amber-300) with wide letter spacing, then the white app name. Scope: the 5 home page cards (Website: Bridge School, Bridge Tracker, Chess; Android: Bridge School, Bridge Quiz) and each card's "?" popup heading. /owner is unchanged.
- [x] Add constant BRAND_PREFIX = "RS7" to src/lib/constants.ts (no existing constant covers it)
- [x] AppCard: new optional prop showBrandPrefix (default false, so /owner is unchanged); when true, render BRAND_PREFIX in bold amber, wide tracking, before the name on the card and in the "?" popup heading
- [x] HomeSection: pass showBrandPrefix to each AppCard
- [x] apps.ts: Bridge Quiz Android card name "rs7 Bridge Quiz" → "Bridge Quiz", so the prefix isn't doubled (displays "RS7 Bridge Quiz")
- [x] Update AppCard / HomeSection CHANGE HISTORY headers

- [x] Brand style change (user, 2026-12-17: "red not yellow and a smaller font"): BRAND_CARD_CLASS text-lg → text-sm, text-amber-300 → text-red-400; BRAND_POPUP_CLASS gets text-sm, text-amber-600 → text-red-600. Update the AppCard colour comment and the AppCard/HomeSection header wording ("bold amber" → "bold red")
- [x] Brand position change (user, 2026-12-17: "place the rs7 underneath the text and in italics"): render the prefix after the name instead of before, on its own line (block, centred, small top margin mt-1), italic; drop mr-2. Same on the card and in the "?" popup heading. Size, weight, spacing and red colours unchanged. Update the AppCard header wording ("before the name" → "below the name")

(#code 2026-12-17, second run: School link still 404, so its gate and link steps stay open.)

## Changes
### src/config/apps.ts
- Bridge Quiz Android card: url changed from the old bridgequiz-native/AndroidBridgequiz.apk release link to https://github.com/richardstuart007/rs7-bridgequiz-native/releases/latest/download/rs7BridgeQuiz.apk; name "Bridge Quiz" → "rs7 Bridge Quiz" (new rs7 app identity)

### src/config/privacyPolicies.ts
- bridge-quiz policy updated in place to match rs7-bridgequiz-native/docs/store/privacy-policy.md: appName "rs7 Bridge Quiz", lastUpdated "17 December 2026", app name changed to "rs7 Bridge Quiz" in the intro, "Information we collect" and "Children" text. Slug "bridge-quiz" unchanged, so the published URL stays the same

### src/lib/constants.ts
- New constant BRAND_PREFIX = 'RS7' (documented in the file header) — the one place the brand text lives

### src/components/AppCard.tsx
- New optional prop showBrandPrefix (default false). When true, renders BRAND_PREFIX before the app name: on the card in bold amber-300, text-lg, wide letter spacing; in the "?" popup heading in amber-600 (amber-300 is unreadable on the white popup). Classes held in local constants BRAND_CARD_CLASS / BRAND_POPUP_CLASS. Header Parameters + CHANGE HISTORY updated

- Brand style changed (user request): prefix now text-sm bold red — red-400 on the card tiles, red-600 in the popup heading (was amber-300 text-lg / amber-600). Header wording and colour comment updated
- Brand position changed (user request): "RS7" now renders after the name, on its own line (block, mt-1), in italics, on the card and in the popup heading; mr-2 removed. Header wording and comment updated

### src/components/HomeSection.tsx
- Passes showBrandPrefix to every AppCard, so all home page cards show RS7; /owner (which also uses AppCard) is unchanged. CHANGE HISTORY updated

### src/config/apps.ts (brand step)
- Bridge Quiz Android card name "rs7 Bridge Quiz" → "Bridge Quiz"; the prefix now supplies "RS7"

### src/config/apps.ts (School link, #code 2026-12-22)
- Bridge School Android card: url changed from the old bridgeschool-native/AndroidBridgeschool.apk release link to https://github.com/richardstuart007/rs7-bridgeschool-native/releases/latest/download/rs7BridgeSchool.apk (link checked: 200). Name unchanged ("Bridge School", RS7 shown below)

## Testing
- [ ] Open / and confirm all 5 cards (Website: Bridge School, Bridge Tracker, Chess; Android: Bridge School, Bridge Quiz) show a small bold italic red "RS7" centred on its own line below the white name, readable on both the blue and green tiles
- [ ] Confirm the Android Bridge Quiz card reads "Bridge Quiz" with RS7 below (no leftover "rs7" in the name) and downloads rs7BridgeQuiz.apk
- [ ] Click "?" on a few cards and confirm the popup heading shows a small italic "RS7" in darker red on the line below the name
- [ ] Open /owner and confirm its cards and table show no RS7 prefix
- [ ] On the Android Bridge School card, click the card and confirm it downloads rs7BridgeSchool.apk (from rs7-bridgeschool-native)
- [ ] On the Bridge Quiz card, click "Privacy policy" and confirm the popup reads "rs7 Bridge Quiz — Privacy Policy", Last updated 17 December 2026
- [ ] Open /privacy/bridge-quiz and confirm the same text, with "rs7 Bridge Quiz" in the intro, "Information we collect" and "Children" sections, and the contact email at the bottom
