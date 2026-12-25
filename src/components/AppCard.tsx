"use client";

//==============================================================================================
//  1) DESCRIPTION
//    AppCard — clickable card linking to an app's URL, with an optional "?" help
//    button that opens a MyPopup showing the app's HTML description and its link.
//
//    Parameters:
//      app     — the app config (name, url, optional description) to render
//      compact — defaults to false; when true, renders the smaller grid-tile
//                variant
//      cardBgClass   — card background classes; defaults to "bg-white"
//      nameTextClass — app name text colour class; defaults to "text-gray-800"
//      showBrandPrefix — defaults to false; when true, the BRAND_PREFIX ("RS7") is
//                        shown in red before the name (BrandName), on the card and in
//                        the "?" popup heading. Full-size cards use its onDark colours,
//                        so give them a dark cardBgClass
//
//  3) CHANGE HISTORY
//    2026-10-24 — new optional cardBgClass / nameTextClass props (defaults keep
//                 the previous white card with dark grey name)
//    2026-12-06 — small "Privacy policy" MyButton under the card when app.privacySlug
//                 is set; opens the policy in a MyPopup (same content as /privacy/[app])
//    2026-12-17 — new optional showBrandPrefix prop (default false) shows the RS7
//                 brand below the name on the card and in the "?" popup heading
//    2026-12-25 — the "?" popup shows the card's full link (app.url) below the description
//    2026-12-26 — compact cards and the "?" popup heading show the brand before the name
//                 through BrandName
//    2026-12-26 — full-size cards also show the brand before the name, on the same line
//    2026-12-26 — full-size cards are 68px high (taller only if the name wraps); compact
//                 cards no longer show the URL (it is in the "?" popup); privacy policy
//                 link and popup removed
//==============================================================================================
import { useState } from "react";
import type { AppConfig } from "@/config/apps";
import MyPopup from "rs7-shared/MyPopup";
import { MyButton } from "rs7-shared/MyButton";
import BrandName from "@/components/BrandName";

export default function AppCard({
  app,
  compact = false,
  cardBgClass = "bg-white",
  nameTextClass = "text-gray-800",
  showBrandPrefix = false,
}: {
  app: AppConfig;
  compact?: boolean;
  cardBgClass?: string;
  nameTextClass?: string;
  showBrandPrefix?: boolean;
}) {
  const [helpOpen, setHelpOpen] = useState(false);
  const popupName = showBrandPrefix ? <BrandName name={app.name} /> : app.name;
  const cardName = showBrandPrefix ? <BrandName name={app.name} onDark={!compact} /> : app.name;
  const cardSizeClass = compact ? "p-3" : "min-h-[68px] px-8 py-2";

  return (
    <>
      <div className="relative">
        <a
          href={app.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`
            flex items-center justify-center ${cardBgClass} border border-gray-200 rounded-lg text-center
            shadow-sm transition-all duration-200
            hover:shadow-md hover:border-gray-400
            ${cardSizeClass}
          `}
        >
          <span className={`font-medium ${nameTextClass} ${compact ? 'text-sm' : 'text-lg'}`}>{cardName}</span>
        </a>

        {app.description && (
          <MyButton
            onClick={() => setHelpOpen(true)}
            aria-label={`About ${app.name}`}
            overrideClass="absolute top-2 right-2 w-5 h-5 md:h-5 rounded-full bg-gray-200 hover:bg-blue-100 text-gray-500 hover:text-blue-600 font-bold"
          >
            ?
          </MyButton>
        )}
      </div>

      <MyPopup isOpen={helpOpen} onClose={() => setHelpOpen(false)} closeOnBackdropClick overrideClass="max-w-3xl">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">{popupName}</h2>
        <div
          className="text-sm text-gray-700 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: app.description ?? "" }}
        />
        {app.url && (
          <p className="mt-4 text-sm text-gray-700">
            <span className="font-semibold text-gray-900">Link: </span>
            <a href={app.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline break-all">
              {app.url}
            </a>
          </p>
        )}
      </MyPopup>
    </>
  );
}
