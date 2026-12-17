//==============================================================================================
//  1) DESCRIPTION
//    constants — the single project constants file for rs7-dashboard; every tunable
//    value lives here.
//
//    LOCAL_REPOS_PATH — the folder on this PC that holds every project repo. Each app's
//                       projectPath in src/config/apps.ts is built from this plus the
//                       project's folder name. A local disk path only, not a github.com link.
//
//    BRAND_PREFIX     — the brand name shown (styled) before each app name on the home
//                       page cards and their "?" popup headings.
//
//  2) NOTES
//    The scripts\*.bat launch scripts hold their own copy of this path on line 1 (a .bat
//    can't read a TS constant). If this value changes, update those 12 files too.
//==============================================================================================

export const LOCAL_REPOS_PATH = String.raw`C:\claude\rs7`

export const BRAND_PREFIX = 'RS7'
