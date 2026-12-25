//==============================================================================================
//  1) DESCRIPTION
//    HomeSection — a titled section on the public home page: a MyBox with a
//    heading above a responsive grid of AppCard tiles. Cards follow HOME_APP_ORDER,
//    with an empty space for an app the section does not have, so each app sits in
//    the same column in every section.
//
//    Parameters:
//      title         — heading text shown above the grid
//      apps          — the app configs to render, one AppCard each
//      bgClass       — Tailwind background class for the box (e.g. "bg-sky-50")
//      cardBgClass   — background classes passed to each AppCard
//      nameTextClass — app name text colour class passed to each AppCard
//
//  2) NOTES
//    Empty spaces are left out on a phone (one column) and after the last card. An app
//    whose name is not in HOME_APP_ORDER goes after the listed ones.
//
//  3) CHANGE HISTORY
//    2026-10-24 — renders inside a MyBox instead of a <section>; new bgClass
//                 prop sets the box background
//    2026-10-24 — new cardBgClass / nameTextClass props passed through to AppCard
//    2026-12-17 — every AppCard shows the RS7 brand prefix (showBrandPrefix)
//    2026-12-26 — cards placed by HOME_APP_ORDER, with empty spaces for missing apps
//==============================================================================================
import AppCard from "@/components/AppCard";
import type { AppConfig } from "@/config/apps";
import { HOME_APP_ORDER } from "@/lib/constants";
import MyBox from "rs7-shared/MyBox";

type HomeSlot = { name: string; app?: AppConfig };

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
  const slots = buildSlots(apps);

  return (
    <MyBox title={title} titleClass="text-lg font-semibold text-gray-700 mb-4" className={boxClass}>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {slots.map(({ name, app }) => {
          if (!app) return <div key={name} aria-hidden="true" className="hidden sm:block" />;
          return <AppCard key={name} app={app} cardBgClass={cardBgClass} nameTextClass={nameTextClass} showBrandPrefix />;
        })}
      </div>
    </MyBox>
  );
}

//----------------------------------------------------------------------------------
//  buildSlots — puts a section's apps in HOME_APP_ORDER, one slot per listed app
//    Params:  apps — the section's app configs, in any order
//    Returns: the slots in display order; a slot without an app is an empty space.
//             Unlisted apps follow the listed ones; no empty slots after the last app
//----------------------------------------------------------------------------------
function buildSlots(apps: AppConfig[]): HomeSlot[] {
  const listed: HomeSlot[] = HOME_APP_ORDER.map((name) => ({ name, app: apps.find((app) => app.name === name) }));
  const unlisted: HomeSlot[] = apps
    .filter((app) => !HOME_APP_ORDER.includes(app.name))
    .map((app) => ({ name: app.name, app }));
  const allSlots = [...listed, ...unlisted];
  const lastUsed = allSlots.findLastIndex((slot) => slot.app !== undefined);
  const slots = allSlots.slice(0, lastUsed + 1);
  return slots;
}
