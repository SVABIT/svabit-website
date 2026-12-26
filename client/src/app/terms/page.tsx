import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of use reflecting SVABIT's current marketing website functionality.",
};

export default function TermsPage() {
  return (
    <>
      <PageHeader
        badge="Legal"
        title="Terms of Use"
        description={SITE_CONFIG.legalNotice}
      />

      <section className="bg-background py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-8 text-sm leading-relaxed text-foreground-muted">
          <div>
            <h2 className="font-display text-xl font-bold text-foreground">
              1. Informational &amp; conceptual website
            </h2>
            <p className="mt-2">
              This website presents SVABIT&apos;s company vision and proposed software product
              concepts. Interactive dashboards, metrics, and workflows use entirely synthetic
              illustrative data and do not represent live advertising accounts or guaranteed
              outcomes.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-foreground">
              2. No commercial service commitment
            </h2>
            <p className="mt-2">
              Submitting an Early Access inquiry expresses interest in product discovery
              conversations and does not create a subscription agreement, service-level commitment,
              or pricing guarantee.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-foreground">
              3. Third-party trademarks
            </h2>
            <p className="mt-2">
              References to external advertising or analytics platforms (such as Google Ads, Meta
              Ads, Google Analytics, Google Search Console, or LinkedIn Ads) are for illustrative
              ecosystem discussion only and do not imply endorsement or official partnership.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-foreground">
              4. Pre-publication review
            </h2>
            <p className="mt-2">
              These terms are a baseline draft matching the current site functionality and should be
              reviewed by qualified legal counsel prior to commercial publication.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
