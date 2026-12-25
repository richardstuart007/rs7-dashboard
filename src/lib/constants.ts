//==============================================================================================
//  1) DESCRIPTION
//    constants — the single project constants file for rs7-dashboard; every tunable
//    value lives here.
//
//    LOCAL_REPOS_PATH — the folder on this PC that holds every project repo. Each app's
//                       projectPath in src/config/apps.ts is built from this plus the
//                       project's folder name. A local disk path only, not a github.com link.
//
//    BRAND_PREFIX     — the brand name shown in red with every project name and
//                       page heading (see BrandName).
//
//    DASHBOARD_TITLE  — the dashboard's title as plain text, for the browser tab.
//
//    HOME_APP_ORDER   — the app names in home page order. Every home page panel places its
//                       cards by this list, so each app keeps the same column.
//
//  2) NOTES
//    The scripts\*.bat launch scripts hold their own copy of this path on line 1 (a .bat
//    can't read a TS constant). If this value changes, update those 12 files too.
//==============================================================================================

export const LOCAL_REPOS_PATH = String.raw`C:\claude\rs7`

export const BRAND_PREFIX = 'RS7'

export const DASHBOARD_TITLE = `${BRAND_PREFIX} Dashboard`

export const HOME_APP_ORDER = ['Bridge School', 'Bridge Quiz', 'Bridge Tracker', 'Chess']
