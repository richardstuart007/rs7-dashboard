//==============================================================================================
//  1) DESCRIPTION
//    Home — public landing page; renders the dashboard heading, then "Website",
//    "Android Download", "iPhone" and "Android Test" sections of AppCard tiles,
//    built from the showOnHome apps in the app registry.
//
//  3) CHANGE HISTORY
//    2026-10-24 — split the single grid into "Website" and "Android Download"
//                 sections (apps flagged androidDownload go in the second)
//    2026-10-24 — sections now render as coloured MyBox boxes (sky / green)
//    2026-10-24 — card tiles dark blue (Website) / dark green (Android) with white names
//    2026-12-25 — new "iPhone" (slate) and "Android Test" (purple) sections
//    2026-12-25 — heading is now "RS7 Dashboard"
//    2026-12-26 — heading uses BrandName (RS7 in red, the rest black)
//==============================================================================================
import HomeSection from "@/components/HomeSection";
import { homeWebsiteApps, homeAndroidApps, homeIphoneApps, homeAndroidTestApps } from "@/config/apps";
import BrandName from "@/components/BrandName";

export default function Home() {
  return (
    <main className="max-w-4xl mx-auto px-4 py-6 sm:px-6 sm:py-16">
      <h1 className="text-2xl font-semibold mb-10 text-center"><BrandName name="Dashboard" /></h1>
      <HomeSection
        title="Website"
        apps={homeWebsiteApps}
        bgClass="bg-sky-50"
        cardBgClass="bg-blue-800 hover:bg-blue-900"
        nameTextClass="text-white"
      />
      <HomeSection
        title="Android Download"
        apps={homeAndroidApps}
        bgClass="bg-green-50"
        cardBgClass="bg-green-800 hover:bg-green-900"
        nameTextClass="text-white"
      />
      <HomeSection
        title="iPhone"
        apps={homeIphoneApps}
        bgClass="bg-slate-100"
        cardBgClass="bg-slate-800 hover:bg-slate-900"
        nameTextClass="text-white"
      />
      <HomeSection
        title="Android Test"
        apps={homeAndroidTestApps}
        bgClass="bg-purple-50"
        cardBgClass="bg-purple-900 hover:bg-purple-950"
        nameTextClass="text-white"
      />
    </main>
  );
}
