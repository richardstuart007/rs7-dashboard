//==============================================================================================
//  1) DESCRIPTION
//    Privacy policy — public, static page for one app's privacy policy, built from
//    the privacyPolicies registry. One HTML page is generated per registry entry at
//    build time; any slug not in the registry returns 404. No login, no client JS,
//    no analytics or cookies.
//
//    Parameters:
//      params.app — the policy slug (e.g. "bridge-quiz")
//==============================================================================================
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { privacyPolicies, getPrivacyPolicy } from "@/config/privacyPolicies";
import PrivacyPolicyContent from "@/components/PrivacyPolicyContent";

export const dynamicParams = false;

export function generateStaticParams() {
  return privacyPolicies.map((p) => ({ app: p.slug }));
}

type Props = { params: Promise<{ app: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { app } = await params;
  const policy = getPrivacyPolicy(app);
  if (!policy) return {};
  return {
    title: `${policy.appName} — Privacy Policy`,
    description: `Privacy policy for the ${policy.appName} app.`,
  };
}

export default async function PrivacyPolicyPage({ params }: Props) {
  const { app } = await params;
  const policy = getPrivacyPolicy(app);
  if (!policy) notFound();

  return (
    <main className="max-w-3xl mx-auto px-4 py-6 sm:px-6 sm:py-16">
      <article className="bg-white border border-gray-200 rounded-lg shadow-sm p-6 sm:p-10">
        <PrivacyPolicyContent policy={policy} />
      </article>
    </main>
  );
}
