# PLAN_native-app-downloads — rs7-dashboard

## Title
Add the native app test builds (Android) and the iPhone app to the home page

## Plan

### Agreed
- Everything goes on the public home page, in two new panels: "Android Test" and "iPhone".
- "rs7-native" means rs7-chess-native.
- The iPhone app is Bridge Quiz, through its TestFlight public link.
- Bridge School and Bridge Quiz get test cards as well as Chess.
- The Bridge Tracker test card is added now, without waiting for its build to finish (user, 2026-12-25). Its link returns "Not Found" until the build is published, then works with no change.
- The two live cards (Bridge Tracker, Chess) still wait for their first release.

### Cards to add now (links checked 2026-12-25, all return 200)

| Panel | Card | URL |
|---|---|---|
| Android Test | Bridge School | https://github.com/richardstuart007/rs7-bridgeschool-native/releases/download/test/rs7BridgeSchool-test.apk |
| Android Test | Bridge Quiz | https://github.com/richardstuart007/rs7-bridgequiz-native/releases/download/test/rs7BridgeQuiz-test.apk |
| Android Test | Chess | https://github.com/richardstuart007/rs7-chess-native/releases/download/test/rs7Chess-test.apk |
| iPhone | Bridge Quiz | https://testflight.apple.com/join/n27vRdmz |

### Cards that wait for their first build

| Panel | Card | URL | Waiting for |
|---|---|---|---|
| Android Test | Bridge Tracker | https://github.com/richardstuart007/rs7-bridge-tracker-native/releases/download/test/rs7BridgeTracker-test.apk | nothing: add now (user, 2026-12-25) |
| Android Download | Bridge Tracker | https://github.com/richardstuart007/rs7-bridge-tracker-native/releases/latest/download/rs7BridgeTracker.apk | first release |
| Android Download | Chess | https://github.com/richardstuart007/rs7-chess-native/releases/latest/download/rs7Chess.apk | first release |

### Proposed choices to review
- Panel order: Website, Android Download, iPhone, Android Test.
- Colours: iPhone is a slate box with dark slate cards; Android Test is a purple box with dark purple cards. Both keep the white names and red RS7.
- `/owner`: the iPhone card also appears in its Production section, as the live Android cards do. The test cards do not, because they are not production.
- "?" popup text on the test cards: Bridge School and Chess use the "test" build profile, which installs alongside the live app. Bridge Quiz uses "preview", which installs over the live app, so its popup says so.

### Steps
- [x] `src/config/apps.ts`: add two optional flags to AppConfig, `androidTest` and `iphoneDownload`, alongside the existing `androidDownload`
- [x] `src/config/apps.ts`: add the three Android Test cards and the iPhone card, each with projectPath, githubRepo, showOnHome and a "?" description. The iPhone description says to install Apple's TestFlight app first; the iPhone card also has privacySlug "bridge-quiz"
- [x] `src/config/apps.ts`: add `homeAndroidTestApps` and `homeIphoneApps`; exclude both new kinds from `homeWebsiteApps`, and the test cards from `productionApps`
- [x] `src/components/AppCard.tsx`: show the card's actual link (app.url, in full, clickable, wrapping on narrow screens) at the bottom of the "?" popup. It is read from app.url, not typed into each description, so it can never differ from where the card goes. Applies to every card with a "?" popup and a url, including the existing website and /owner cards; update the file header
- [x] `src/app/page.tsx`: add the iPhone and Android Test panels using the existing HomeSection component; update the file header
- [x] `.claude/CLAUDE.md`: record the three waiting cards and their links under "Outstanding items", and update the `/` route description
- [x] Type-check with npx tsc --noEmit
- [x] `src/config/apps.ts`: add the Bridge Tracker card to Android Test, using the link in the waiting table. Its popup says it installs over the live app, because the running build uses the "preview" profile
- [x] `.claude/CLAUDE.md`: remove the Bridge Tracker test row from "Outstanding items"
- [x] Type-check again, and add Bridge Tracker to the Testing list
- [x] `src/app/page.tsx`: home page heading "Dashboard" → "RS7 Dashboard" (user, 2026-12-25), and the same for the browser tab title in `src/app/layout.tsx`, through a new DASHBOARD_TITLE constant built from BRAND_PREFIX; type-check and add to the Testing list
- Branding rule (user, 2026-12-25): RS7 is part of the branding, so it is always in capitals and in red; the rest of the name can be black. Folder names, repo names and web addresses stay lowercase, because they are real addresses.
- [x] New component `src/components/BrandName.tsx`: shows "RS7" (BRAND_PREFIX) in bold italic red-600, then the given name in black, on one line. One component, so the style is set in one place
- [x] `src/app/page.tsx`: heading uses BrandName: red RS7, black "Dashboard". The browser tab stays plain text "RS7 Dashboard" (a tab title cannot be coloured)
- [x] `src/app/owner/page.tsx`: heading "RS7 Admin Dashboard", and RS7 before every project name in the Production and Localhost sections, all through BrandName. Localhost names become black instead of each project's own colour; the Windows Terminal tabs keep those colours, and their titles gain "RS7 ". "Other" (Host Vercel, GitHub, Cloudflare) keeps its names: outside services. Links need no change: all project links already point to rs7
- [x] `src/components/AppCard.tsx`: compact (/owner) cards and all branded "?" popup headings use BrandName. Home page cards keep RS7 in red below a white name, because black is unreadable on the dark tiles
- [x] Type-check and add the branding checks to the Testing list
- [x] Home page cards: RS7 on the same line as the app name, before it, e.g. "RS7 Bridge School" (user, 2026-12-26), instead of on its own line below. `src/components/BrandName.tsx` gains an onDark option (default false): lighter red (red-400) RS7 and a white name, for the dark tiles. `src/components/AppCard.tsx` then uses BrandName for every branded card, and its separate below-the-name style is removed
- [x] /owner: RS7 in italic, as on the home page (user, 2026-12-26). BrandName already sets italic there, so no code change; the user confirms it in the browser (see Testing)
- [x] Type-check and update the Testing list
- [x] `src/components/AppCard.tsx`: home page cards 68px high (user, 2026-12-26; was about 94px), as a minimum height with the name centred, so a long name can still wrap on a narrow screen
- [x] `src/components/AppCard.tsx`: remove the web address from the /owner cards (user, 2026-12-26); it is in the "?" popup
- [x] `src/config/apps.ts`: the /owner Production section shows no download cards (user, 2026-12-26): remove the Android Bridge School (GitHub) and iPhone Bridge Quiz cards from it. Both stay on the home page. This replaces the earlier choice to show the iPhone card there, and no type labels are needed because no names repeat
- [x] /owner Production: remove the Bridge Quiz card as well (user, 2026-12-26: there is no Bridge Quiz website, only the phone app)
- [x] Remove the privacy policy from the dashboard (user, 2026-12-26: keep the page): the card link and popup in AppCard.tsx, and privacySlug in apps.ts (the type and both Bridge Quiz cards). The public page /privacy/bridge-quiz and its files stay, with nothing linking to it
- [x] `.claude/CLAUDE.md`: update the privacy route and file entries
- [x] Type-check, and update the Testing list (including removing its privacy policy check)
- [x] `src/app/owner/page.tsx`: the privacy policy shows in one place only, the /owner Production box (user, 2026-12-26): one small link per entry in the privacyPolicies registry, below the cards, reading "RS7 Bridge Quiz privacy policy" and opening /privacy/bridge-quiz in a new tab. No privacy link on any card or on the home page
- [x] `.claude/CLAUDE.md`: note that the /owner Production box is the only link to the privacy pages
- [x] Type-check and update the Testing list
- [x] Home page cards line up in columns across all four panels (user, 2026-12-26), always in the order Bridge School, Bridge Quiz, Bridge Tracker, Chess, with an empty space where a panel has no such app. The order is a new constant HOME_APP_ORDER in `src/lib/constants.ts` (no existing constant covers it); `src/components/HomeSection.tsx` places each app in its column. An app missing from the list goes after the four, so it is never hidden
- [x] Keep the current page width and grid (user, 2026-12-26: 3 to a row, not too wide, as it is meant for a mobile): 3 columns on a computer, with Chess starting row 2 under Bridge School; 2 on a tablet; 1 on a phone. Empty spaces are left out on a phone, and after the last card in a panel, so no blank row appears
- [x] Type-check and update the Testing list

## Changes
### src/config/apps.ts
- New optional AppConfig flags androidTest and iphoneDownload
- Four new cards: iPhone Bridge Quiz (TestFlight); Android Test Bridge School, Bridge Quiz and Chess
- New homeIphoneApps and homeAndroidTestApps lists; homeWebsiteApps excludes both kinds, productionApps (/owner) excludes the test builds
- Bridge Tracker added to Android Test, ahead of its first test build being published
- privacySlug removed; productionApps (/owner) now leaves out every download card, so it shows only the websites
### src/components/AppCard.tsx
- The "?" popup shows the card's full, clickable link below the description, read from app.url
- Compact cards and the "?" popup heading show red RS7 before the name, through BrandName
- Home page cards show RS7 on the same line, before the app name; the separate below-the-name style is removed
- Home page cards 68px high; /owner cards no longer show the web address
- Privacy policy link and popup removed from the cards
### src/components/PrivacyPolicyContent.tsx
- Header comment only: now used just by the /privacy page, which stays
### src/components/BrandName.tsx (new)
- Red "RS7" then a black name on one line; the single place this style is set
- onDark option (lighter red, white name) for the dark home page tiles
### src/app/page.tsx
- New "iPhone" (slate) and "Android Test" (purple) panels, reusing HomeSection
- Heading "Dashboard" → "RS7 Dashboard", RS7 in red and the rest black
### src/app/owner/page.tsx
- RS7 brand on the heading and on every Production and Localhost name; Localhost names now black; Windows Terminal tab titles start with "RS7 "
- Production box shows a "RS7 Bridge Quiz privacy policy" link below the cards, the only link to that page
### src/app/layout.tsx
- Browser tab title "Dashboard" → "RS7 Dashboard"
### src/lib/constants.ts
- New DASHBOARD_TITLE, built from BRAND_PREFIX, used for the browser tab title
- New HOME_APP_ORDER: Bridge School, Bridge Quiz, Bridge Tracker, Chess
### src/components/HomeSection.tsx
- Cards placed by HOME_APP_ORDER, so each app keeps the same column in every panel, with an empty space where a panel has no such app (none on a phone)
### .claude/CLAUDE.md (local only, not committed)
- Home route description updated; the two waiting live cards (Bridge Tracker, Chess) listed under Outstanding items

## Testing
- [ ] On / on a computer, 3 cards to a row and each app in the same column in every panel: Bridge School, Bridge Quiz, Bridge Tracker, then Chess on row 2 under Bridge School. Website has a space for Bridge Quiz; iPhone has a space before Bridge Quiz
- [ ] On / on a phone, one column in the same order with no empty gaps
- [ ] On / the cards are shorter (68px) with the name centred, and no card shows a "Privacy policy" link
- [ ] Open /owner: the Production box has one "RS7 Bridge Quiz privacy policy" link below the cards, which opens the policy page in a new tab; there is no other privacy link on /owner or on /
- [ ] Open / and confirm the heading and the browser tab both read "RS7 Dashboard", with RS7 in red and "Dashboard" in black in the heading
- [ ] Open / and confirm four panels in this order: Website, Android Download, iPhone, Android Test
- [ ] On / every card shows a red italic RS7 on the same line as the white app name (e.g. "RS7 Bridge School"), readable on all four tile colours and on a phone screen
- [ ] iPhone panel: Bridge Quiz only; on the iPhone, tapping the card opens TestFlight's rs7 Bridge Quiz page
- [ ] Android Test panel: Bridge School, Bridge Quiz, Bridge Tracker and Chess; on the Android phone, each card downloads its -test.apk file (Bridge Tracker only once its build is published)
- [ ] Open the "?" popup on several cards, including an existing one: the full link shows at the bottom, works when clicked, and wraps on a phone screen
- [ ] The Bridge Quiz and Bridge Tracker test popups say they install over the live app; Bridge School and Chess say alongside
- [ ] Open /owner: the Production section shows only Bridge School, Bridge Tracker and Chess, each opening its Vercel site, with no web address on any card
- [ ] Open /owner: the heading reads "RS7 Admin Dashboard", and every Production and Localhost name starts with a red italic RS7 followed by a black name; Host Vercel, GitHub and Cloudflare are unchanged
- [ ] Open a "?" popup on / and on /owner: the heading shows red RS7, then the app name in black
- [ ] On /owner, click a Localhost name (opens VS Code) and a Start button (the terminal tab title starts with RS7)
