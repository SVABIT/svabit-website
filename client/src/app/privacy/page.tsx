import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy reflecting SVABIT's current marketing website functionality.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        badge="Legal"
        title="Privacy Policy"
        description={SITE_CONFIG.legalNotice}
      />

      <section className="bg-background py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-8 text-sm leading-relaxed text-foreground-muted">
          <div>
            <h2 className="font-display text-xl font-bold text-foreground">
              1. Information we collect through this website
            </h2>
            <p className="mt-2">
              When you voluntarily submit the Early Access or Contact forms, we collect the fields
              you provide (such as name, email address, company name, role, and optional workflow
              details).
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-foreground">
              2. Browser preferences &amp; local storage
            </h2>
            <p className="mt-2">
              This website stores your selected brand theme and dark/light appearance preference
              locally in your browser using <code>localStorage</code> so your selection persists
              across visits. No advertising or cross-site tracking cookies are set by default.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-foreground">
              3. How submissions are stored
            </h2>
            <p className="mt-2">
              In local development mode, form submissions are stored inside the local server
              repository. Submissions are not transmitted to third-party email or CRM providers
              unless explicitly configured by the site operator.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-foreground">
              4. Pre-publication review
            </h2>
            <p className="mt-2">
              Before launching commercially with production databases, analytics, or email
              providers, this policy should be reviewed and updated by qualified legal counsel.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
