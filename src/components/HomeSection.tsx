//==============================================================================================
//  1) DESCRIPTION
//    HomeSection — a titled section on the public home page: a MyBox with a
//    heading above a responsive grid of AppCard tiles.
//
//    Parameters:
//      title         — heading text shown above the grid
//      apps          — the app configs to render, one AppCard each
//      bgClass       — Tailwind background class for the box (e.g. "bg-sky-50")
//      cardBgClass   — background classes passed to each AppCard
//      nameTextClass — app name text colour class passed to each AppCard
//
//  3) CHANGE HISTORY
//    2026-10-24 — renders inside a MyBox instead of a <section>; new bgClass
//                 prop sets the box background
//    2026-10-24 — new cardBgClass / nameTextClass props passed through to AppCard
//    2026-12-17 — every AppCard shows the RS7 brand prefix (showBrandPrefix)
//==============================================================================================
import AppCard from "@/components/AppCard";
import type { AppConfig } from "@/config/apps";
import MyBox from "rs7-shared/MyBox";

export default function HomeSection({
  title,
  apps,
  bgClass,
  cardBgClass,
  nameTextClass,
}: {
  title: string;
  apps: AppConfig[];
  bgClass: string;
  cardBgClass?: string;
  nameTextClass?: string;
}) {
  const boxClass = `mb-10 p-4 sm:p-6 ${bgClass}`;

  return (
    <MyBox title={title} titleClass="text-lg font-semibold text-gray-700 mb-4" className={boxClass}>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {apps.map((app) => (
          <AppCard key={app.name} app={app} cardBgClass={cardBgClass} nameTextClass={nameTextClass} showBrandPrefix />
        ))}
      </div>
    </MyBox>
  );
}
