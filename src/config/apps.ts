import { LOCAL_REPOS_PATH } from '@/lib/constants'

export type DevVariant = {
  script: 'locallocal' | 'localdev' | 'localprod'
  port: number
  db: string
}

export interface AppConfig {
  category: 'production' | 'dev' | 'other';
  name: string;
  url?: string;
  projectPath?: string;
  githubRepo?: string;
  vercelProject?: string;
  variants?: DevVariant[];
  showOnHome?: boolean;
  androidDownload?: boolean;
  androidTest?: boolean; // Android test build: unlisted /android-test page
  iphoneDownload?: boolean; // TestFlight link: home page "iPhone" panel
  description?: string;
  color?: string;
  colorForeground?: string;
}

export const apps: AppConfig[] = [
  // ---- Production ----
  {
    category: 'production',
    name: "Bridge School",
    url: process.env.NEXT_PUBLIC_BRIDGE_SCHOOL_URL,
    projectPath: buildProjectPath('rs7-bridgeschool'),
    githubRepo: "rs7-bridgeschool",
    vercelProject: "rs7-bridgeschool",
    showOnHome: true,
    description: `
      <p class="mb-3">Video and PDF material for the card game of bridge, alongside a Quiz on the material to make sure you understand it.
        You can take the quiz as many times as you like.</p>
      <p class="text-base font-semibold text-gray-900 mt-4 mb-2">What's included</p>
      <ul class="list-disc pl-5 mb-3">
        <li class="mb-1"><span class="font-semibold text-gray-900">NZ Bridge</span> Beginner and Intermediate lessons.
          Ask to have access to this after you create a profile, as by default it is not available.</li>
        <li class="mb-1">Bidding conventions, Video and PDF</li>
        <li class="mb-1">Quizzes on the material</li>
        <li class="mb-1">History of your quiz results</li>
      </ul>
    `,
  },
  {
    category: 'production',
    name: "Bridge School",
    url: "https://github.com/richardstuart007/rs7-bridgeschool-native/releases/latest/download/rs7BridgeSchool.apk",
    projectPath: buildProjectPath('rs7-bridgeschool-native'),
    githubRepo: "rs7-bridgeschool-native",
    showOnHome: true,
    androidDownload: true,
    description: `<p class="mb-3">Android app version of Bridge School: the lesson videos, downloaded to the phone and playable offline.</p>`,
  },
  {
    category: 'production',
    name: "Bridge Quiz",
    url: "https://github.com/richardstuart007/rs7-bridgequiz-native/releases/latest/download/rs7BridgeQuiz.apk",
    projectPath: buildProjectPath('rs7-bridgequiz-native'),
    githubRepo: "rs7-bridgequiz-native",
    showOnHome: true,
    androidDownload: true,
    description: `<p class="mb-3">Android quiz app from Bridge School: offline bidding quizzes on the lesson subjects, showing the correct answer after each question. Results are not saved.</p>`,
  },
  {
    category: 'production',
    name: "Bridge Tracker",
    url: "https://github.com/richardstuart007/rs7-bridge-tracker-native/releases/latest/download/rs7BridgeTracker.apk",
    projectPath: buildProjectPath('rs7-bridge-tracker-native'),
    githubRepo: "rs7-bridge-tracker-native",
    showOnHome: true,
    androidDownload: true,
    description: `<p class="mb-3">Android app version of Bridge Tracker: bridge results and player rankings.</p>`,
  },
  {
    category: 'production',
    name: "Chess",
    url: "https://github.com/richardstuart007/rs7-chess-native/releases/latest/download/rs7Chess.apk",
    projectPath: buildProjectPath('rs7-chess-native'),
    githubRepo: "rs7-chess-native",
    showOnHome: true,
    androidDownload: true,
    description: `<p class="mb-3">Android app version of Chess: game analysis and study tools.</p>`,
  },
  {
    category: 'production',
    name: "Bridge Tracker",
    url: process.env.NEXT_PUBLIC_BRIDGE_TRACKER_URL,
    projectPath: buildProjectPath('rs7-bridge-tracker'),
    githubRepo: "rs7-bridge-tracker",
    vercelProject: "rs7-bridge-tracker",
    showOnHome: true,
    description: `
                <p class="text-base font-semibold text-gray-900 mb-2">What's included</p>
                <ul class="list-disc pl-5 mb-3">
                    <li class="mb-1">AKBC Session results</li>
                    <li class="mb-1">Tracked Players Results</li>
                    <li class="mb-1">Player & Partnership Statistics and graphs</li>
                    <li class="mb-1">Player & Partnership Ranking</li>
                </ul>


                <p class="text-base font-semibold text-gray-900 mt-4 mb-2">Initial Data Load </p>
                <ul class="list-disc pl-5 mb-3">
                    <li class="mb-1">https://www.nzbridge.co.nz/ & https://auckland.nzbridgeclub.org/</li>
                    <li class="mb-1">AKBC <span class="font-semibold text-gray-900">RESULTS</span> and <span
                            class="font-semibold text-gray-900">PLAYERS</span> from <span
                            class="font-semibold text-gray-900">2024</span> onwards</li>
                    <li class="mb-1">AKBC PLAYERS (above) in all competitions since <span class="font-semibold text-gray-900">May
                            2025</span></li>
                </ul>

                <p class="text-base font-semibold text-gray-900 mt-4 mb-2">Ongoing Daily Data Update </p>
                <ul class="list-disc pl-5 mb-3">
                    <li class="mb-1">https://www.nzbridge.co.nz/</li>
                    <li class="mb-1">AKBC RESULTS</li>
                    <li class="mb-1">TRACKED PLAYERS at all clubs</li>
                </ul>
    `,
  },
  {
    category: 'production',
    name: "Chess",
    url: process.env.NEXT_PUBLIC_CHESS_ANALYSIS_URL,
    projectPath: buildProjectPath('rs7-chess'),
    githubRepo: "rs7-chess",
    vercelProject: "rs7-chess",
    showOnHome: true,
    description: `<p class="mb-3">Chess game analysis and study tools.</p>`,
  },

  // ---- iPhone (TestFlight) ----
  {
    category: 'production',
    name: "Bridge Quiz",
    url: "https://testflight.apple.com/join/n27vRdmz",
    projectPath: buildProjectPath('rs7-bridgequiz-native'),
    githubRepo: "rs7-bridgequiz-native",
    showOnHome: true,
    iphoneDownload: true,
    description: `<p class="mb-3">iPhone version of Bridge Quiz: offline bidding quizzes on the lesson subjects, showing the correct answer after each question. Results are not saved.</p>
      <p class="mb-3">First install Apple's free TestFlight app from the App Store, then open the link below on your iPhone. TestFlight always offers the latest version.</p>`,
  },

  // ---- Android test builds (GitHub "test" pre-release of each native repo) ----
  {
    category: 'production',
    name: "Bridge School",
    url: "https://github.com/richardstuart007/rs7-bridgeschool-native/releases/download/test/rs7BridgeSchool-test.apk",
    projectPath: buildProjectPath('rs7-bridgeschool-native'),
    githubRepo: "rs7-bridgeschool-native",
    showOnHome: true,
    androidTest: true,
    description: `<p class="mb-3">Latest Android test build of Bridge School, for trying changes before they are released. Installs alongside the live app, so you can keep both on the phone.</p>`,
  },
  {
    category: 'production',
    name: "Bridge Quiz",
    url: "https://github.com/richardstuart007/rs7-bridgequiz-native/releases/download/test/rs7BridgeQuiz-test.apk",
    projectPath: buildProjectPath('rs7-bridgequiz-native'),
    githubRepo: "rs7-bridgequiz-native",
    showOnHome: true,
    androidTest: true,
    description: `<p class="mb-3">Latest Android test build of Bridge Quiz, for trying changes before they are released. <span class="font-semibold text-gray-900">Installs over the live app</span>, replacing it on the phone.</p>`,
  },
  {
    category: 'production',
    name: "Bridge Tracker",
    url: "https://github.com/richardstuart007/rs7-bridge-tracker-native/releases/download/test/rs7BridgeTracker-test.apk",
    projectPath: buildProjectPath('rs7-bridge-tracker-native'),
    githubRepo: "rs7-bridge-tracker-native",
    showOnHome: true,
    androidTest: true,
    description: `<p class="mb-3">Latest Android test build of Bridge Tracker, for trying changes before they are released. <span class="font-semibold text-gray-900">Installs over the live app</span>, replacing it on the phone.</p>`,
  },
  {
    category: 'production',
    name: "Chess",
    url: "https://github.com/richardstuart007/rs7-chess-native/releases/download/test/rs7Chess-test.apk",
    projectPath: buildProjectPath('rs7-chess-native'),
    githubRepo: "rs7-chess-native",
    showOnHome: true,
    androidTest: true,
    description: `<p class="mb-3">Latest Android test build of Chess, for trying changes before they are released. Installs alongside the live app, so you can keep both on the phone.</p>`,
  },

  // ---- Dev (localhost) ----
  {
    category: 'dev',
    name: "Dashboard",
    projectPath: buildProjectPath('rs7-dashboard'),
    githubRepo: "rs7-dashboard",
    vercelProject: "rs7-dashboard",
    color: "#5b21b6",
    colorForeground: "#ffffff",
    variants: [
      { script: 'locallocal', port: 4000, db: 'local' },
    ],
  },
  {
    category: 'dev',
    name: "DB Admin",
    projectPath: buildProjectPath('rs7-dbadmin'),
    githubRepo: "rs7-dbadmin",
    color: "#1d4ed8",
    colorForeground: "#ffffff",
    variants: [
      { script: 'locallocal', port: 4010, db: 'local' },
    ],
  },
  {
    category: 'dev',
    name: "Shared UI",
    projectPath: buildProjectPath('rs7-shared'),
    githubRepo: "rs7-shared",
    color: "#b91c1c",
    colorForeground: "#ffffff",
    variants: [
      { script: 'locallocal', port: 4020, db: 'local' },
    ],
  },
  {
    category: 'dev',
    name: "Bridge School",
    projectPath: buildProjectPath('rs7-bridgeschool'),
    githubRepo: "rs7-bridgeschool",
    vercelProject: "rs7-bridgeschool",
    color: "#b45309",
    colorForeground: "#ffffff",
    variants: [
      { script: 'locallocal', port: 4030, db: 'local' },
      { script: 'localdev',   port: 4031, db: 'dev'   },
      { script: 'localprod',  port: 4032, db: 'prod'  },
    ],
  },
  {
    category: 'dev',
    name: "Bridge Tracker",
    projectPath: buildProjectPath('rs7-bridge-tracker'),
    githubRepo: "rs7-bridge-tracker",
    vercelProject: "rs7-bridge-tracker",
    color: "#db2777",
    colorForeground: "#ffffff",
    variants: [
      { script: 'locallocal', port: 4040, db: 'local' },
      { script: 'localprod',  port: 4042, db: 'prod'  },
    ],
  },
  {
    category: 'dev',
    name: "Chess",
    projectPath: buildProjectPath('rs7-chess'),
    githubRepo: "rs7-chess",
    vercelProject: "rs7-chess",
    color: "#eab308",
    colorForeground: "#1f2937",
    variants: [
      { script: 'locallocal', port: 4050, db: 'local' },
      { script: 'localprod',  port: 4052, db: 'prod'  },
    ],
  },
  {
    category: 'dev',
    name: "Infostore",
    projectPath: buildProjectPath('rs7-infostore'),
    githubRepo: "rs7-infostore",
    color: "#047857",
    colorForeground: "#ffffff",
    variants: [
      { script: 'locallocal', port: 4060, db: 'local' },
      { script: 'localprod',  port: 4062, db: 'prod'  },
    ],
  },

  // ---- Other ----
  {
    category: 'other',
    name: "Host Vercel",
    url: process.env.NEXT_PUBLIC_HOST_VERCEL_URL,
    description: `<p class="mb-3">Manage deployments and projects hosted on Vercel.</p>`,
  },
  {
    category: 'other',
    name: "GitHub",
    url: process.env.NEXT_PUBLIC_GITHUB_URL,
    description: `<p class="mb-3">Code repositories and version control on GitHub.</p>`,
  },
  {
    category: 'other',
    name: "GitHub Rachael",
    url: "https://github.com/rstu746",
    description: `<p class="mb-3">Code repositories for the iPhone versions of the apps.</p>`,
  },
  {
    category: 'other',
    name: "Cloudflare",
    url: process.env.NEXT_PUBLIC_CLOUDFLARE_URL,
    description: `<p class="mb-3">DNS, CDN, and security management via Cloudflare.</p>`,
  },
];

export const homeWebsiteApps = apps.filter((app) => app.showOnHome && !app.androidDownload && !app.androidTest && !app.iphoneDownload);
export const homeAndroidApps = apps.filter((app) => app.showOnHome && app.androidDownload);
export const homeIphoneApps = apps.filter((app) => app.showOnHome && app.iphoneDownload);
export const homeAndroidTestApps = apps.filter((app) => app.showOnHome && app.androidTest);
export const productionApps = apps.filter((app) => app.category === 'production' && !app.androidDownload && !app.androidTest && !app.iphoneDownload);
export const devApps = apps.filter((app) => app.category === 'dev');
export const otherApps = apps.filter((app) => app.category === 'other');

//----------------------------------------------------------------------------------
//  buildProjectPath — full local path of a project repo: LOCAL_REPOS_PATH + folder
//    Params:  folder — the project's folder name under LOCAL_REPOS_PATH
//    Returns: e.g. C:\claude\rs7\rs7-chess
//----------------------------------------------------------------------------------
function buildProjectPath(folder: string): string {
  const projectPath = LOCAL_REPOS_PATH + '\\' + folder
  return projectPath
}
