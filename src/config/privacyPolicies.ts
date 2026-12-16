//==============================================================================================
//  1) DESCRIPTION
//    privacyPolicies — registry of public app privacy policies, rendered by the
//    /privacy/[app] route. Each entry's slug is its URL segment
//    (e.g. "bridge-quiz" → /privacy/bridge-quiz). Slugs must never change once
//    published: app stores link to these URLs.
//
//    To add a policy for another app, add one entry here; no new page file is needed.
//==============================================================================================

export type PrivacySection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type PrivacyPolicy = {
  slug: string;
  appName: string;
  lastUpdated: string;
  intro: string[];
  sections: PrivacySection[];
  contactEmail: string;
};

export const privacyPolicies: PrivacyPolicy[] = [
  {
    slug: "bridge-quiz",
    appName: "rs7 Bridge Quiz",
    lastUpdated: "17 December 2026",
    intro: [
      'rs7 Bridge Quiz is a free app for practising contract bridge bidding. It is published by Richard Stuart ("we").',
    ],
    sections: [
      {
        heading: "Information we collect",
        paragraphs: [
          "None. rs7 Bridge Quiz does not collect, store or share any personal information or usage data.",
        ],
        bullets: [
          "There are no accounts, logins or sign-ups.",
          "Your quiz answers and scores are kept only in the phone's memory while a quiz is open. They are discarded when the quiz ends and are never saved or sent anywhere.",
          "The app contains no advertising, analytics or tracking.",
          "The quiz questions are built into the app. The app does not connect to the internet.",
        ],
      },
      {
        heading: "Third parties",
        paragraphs: [
          "We do not share any information with third parties, because we do not collect any.",
          "The app is downloaded through Google Play or the Apple App Store. Those stores may collect information under their own privacy policies, which we do not control.",
        ],
      },
      {
        heading: "Children",
        paragraphs: [
          "rs7 Bridge Quiz is not directed at children and collects no information from anyone, including children.",
        ],
      },
      {
        heading: "Changes",
        paragraphs: [
          'If this policy changes, the new version will be posted on this page with a new "Last updated" date.',
        ],
      },
    ],
    contactEmail: "richardstuart007@hotmail.com",
  },
];

export function getPrivacyPolicy(slug: string): PrivacyPolicy | undefined {
  return privacyPolicies.find((p) => p.slug === slug);
}
