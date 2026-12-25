//==============================================================================================
//  1) DESCRIPTION
//    AndroidTestPage — unlisted page showing the "Android Test" section of AppCard
//    tiles (the test APKs), so test builds can be installed without users seeing
//    them on the home page.
//
//  2) NOTES
//    Unlisted, not locked: there is no login, so anyone with the address can open it.
//    It is linked only from the dev-only /owner page, and the robots metadata asks
//    search engines not to list it. Do not link to it from a public page.
//
//  3) CHANGE HISTORY
//    2026-12-26 — new page; the section moved here from the home page
//==============================================================================================
import type { Metadata } from "next";
import HomeSection from "@/components/HomeSection";
import { homeAndroidTestApps } from "@/config/apps";
import BrandName from "@/components/BrandName";
import { BRAND_PREFIX } from "@/lib/constants";

export const metadata: Metadata = {
  title: `${BRAND_PREFIX} Android Test`,
  robots: { index: false, follow: false },
};

export default function AndroidTestPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 py-6 sm:px-6 sm:py-16">
      <h1 className="text-2xl font-semibold mb-10 text-center"><BrandName name="Dashboard" /></h1>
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
