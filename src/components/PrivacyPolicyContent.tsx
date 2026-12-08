//==============================================================================================
//  1) DESCRIPTION
//    PrivacyPolicyContent — the body of one app privacy policy (title, last-updated
//    date, sections, contact). Shared by the public /privacy/[app] page and the
//    AppCard privacy popup so both always show the same text.
//
//    Parameters:
//      policy — the PrivacyPolicy entry from the privacyPolicies registry
//==============================================================================================
import type { PrivacyPolicy } from "@/config/privacyPolicies";

export default function PrivacyPolicyContent({ policy }: { policy: PrivacyPolicy }) {
  return (
    <div className="text-gray-700 leading-relaxed">
      <h1 className="text-2xl font-semibold text-gray-800 mb-2">{policy.appName} — Privacy Policy</h1>
      <p className="text-sm text-gray-500 mb-8">Last updated: {policy.lastUpdated}</p>

      {policy.intro.map((text) => (
        <p key={text} className="mb-4">{text}</p>
      ))}

      {policy.sections.map((section) => (
        <section key={section.heading} className="mt-8">
          <h2 className="text-lg font-semibold text-gray-800 mb-3">{section.heading}</h2>
          {section.paragraphs?.map((text) => (
            <p key={text} className="mb-4">{text}</p>
          ))}
          {section.bullets && (
            <ul className="list-disc pl-6 space-y-2 mb-4">
              {section.bullets.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
          )}
        </section>
      ))}

      <section className="mt-8">
        <h2 className="text-lg font-semibold text-gray-800 mb-3">Contact</h2>
        <p>
          Questions about this policy:{" "}
          <a href={`mailto:${policy.contactEmail}`} className="text-blue-700 underline hover:text-blue-900">
            {policy.contactEmail}
          </a>
        </p>
      </section>
    </div>
  );
}
