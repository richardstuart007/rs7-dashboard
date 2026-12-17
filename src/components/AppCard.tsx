"use client";

//==============================================================================================
//  1) DESCRIPTION
//    AppCard — clickable card linking to an app's URL, with an optional "?" help
//    button that opens a MyPopup showing the app's HTML description.
//
//    Parameters:
//      app     — the app config (name, url, optional description) to render
//      compact — defaults to false; when true, renders the smaller grid-tile
//                variant with the URL shown beneath the name
//      cardBgClass   — card background classes; defaults to "bg-white"
//      nameTextClass — app name text colour class; defaults to "text-gray-800"
//      showBrandPrefix — defaults to false; when true, the BRAND_PREFIX ("RS7") is
//                        shown in small bold italic red on its own line below the name,
//                        on the card and in the "?" popup heading
//
//  3) CHANGE HISTORY
//    2026-10-24 — new optional cardBgClass / nameTextClass props (defaults keep
//                 the previous white card with dark grey name)
//    2026-12-06 — small "Privacy policy" MyButton under the card when app.privacySlug
//                 is set; opens the policy in a MyPopup (same content as /privacy/[app])
//    2026-12-17 — new optional showBrandPrefix prop (default false) shows the RS7
//                 brand below the name on the card and in the "?" popup heading
//==============================================================================================
import { useState } from "react";
import type { AppConfig } from "@/config/apps";
import MyPopup from "rs7-shared/MyPopup";
import { MyButton } from "rs7-shared/MyButton";
import { getPrivacyPolicy } from "@/config/privacyPolicies";
import PrivacyPolicyContent from "@/components/PrivacyPolicyContent";
import { BRAND_PREFIX } from "@/lib/constants";

//
//  Brand: small bold italic red, on its own line below the name — red-400 on the
//  dark card tiles (a darker red is unreadable on dark blue/green), red-600 on the
//  white "?" popup
//
const BRAND_CARD_CLASS = "block mt-1 text-sm font-bold italic tracking-widest text-red-400";
const BRAND_POPUP_CLASS = "block mt-1 text-sm font-bold italic tracking-widest text-red-600";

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
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const privacyPolicy = app.privacySlug ? getPrivacyPolicy(app.privacySlug) : undefined;
  const cardBrandPrefix = showBrandPrefix ? <span className={BRAND_CARD_CLASS}>{BRAND_PREFIX}</span> : null;
  const popupBrandPrefix = showBrandPrefix ? <span className={BRAND_POPUP_CLASS}>{BRAND_PREFIX}</span> : null;

  return (
    <>
      <div className="relative">
        <a
          href={app.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`
            block ${cardBgClass} border border-gray-200 rounded-lg text-center
            shadow-sm transition-all duration-200
            hover:shadow-md hover:border-gray-400
            ${compact ? 'p-3' : 'p-8'}
          `}
        >
          <span className={`font-medium ${nameTextClass} ${compact ? 'text-sm' : 'text-lg'}`}>{app.name}</span>
          {cardBrandPrefix}
          {compact && (
            <p className="text-xs text-gray-400 truncate mt-0.5">{app.url}</p>
          )}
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

        {privacyPolicy && (
          <MyButton
            onClick={() => setPrivacyOpen(true)}
            overrideClass="mx-auto mt-1 h-auto md:h-auto px-0 md:px-0 bg-transparent hover:bg-transparent text-xs text-gray-500 hover:text-gray-800 underline"
          >
            Privacy policy
          </MyButton>
        )}
      </div>

      {privacyPolicy && (
        <MyPopup isOpen={privacyOpen} onClose={() => setPrivacyOpen(false)} closeOnBackdropClick overrideClass="max-w-3xl">
          <PrivacyPolicyContent policy={privacyPolicy} />
        </MyPopup>
      )}

      <MyPopup isOpen={helpOpen} onClose={() => setHelpOpen(false)} closeOnBackdropClick overrideClass="max-w-3xl">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">{app.name}{popupBrandPrefix}</h2>
        <div
          className="text-sm text-gray-700 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: app.description ?? "" }}
        />
      </MyPopup>
    </>
  );
}
