import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldAlert, TrendingUp } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { CTASection } from "@/components/sections/CTASection";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Paid Advertising Automation",
  description:
    "Explore SVABIT's planned capabilities for paid advertising workflows, budget pacing, search term reviews, and approval-based optimizations.",
};

const WORKFLOWS = [
  "Campaign planning & structure recommendations",
  "Search term analysis & negative keyword proposals",
  "Budget pacing tracking & early variance alerts",
  "Underperforming ad identification",
  "Rule-based safeguards & daily cap boundaries",
  "Approval-based campaign modification history",
];

export default function PaidAdvertisingPage() {
  return (
    <>
      <PageHeader
        badge="Initial Technical Research Direction"
        title="Paid advertising operations, structured for scale."
        description="Google Ads is our initial technical research direction, with Meta Ads and additional channels considered for the future. No production ad-platform integrations are finalized yet."
      >
        <ButtonLink href="/products/digital-marketing/early-access" size="lg">
          Share Your PPC Workflow
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </ButtonLink>
      </PageHeader>

      <section className="border-b border-border/70 bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6 rounded-2xl border border-border bg-surface p-7 space-y-3">
            <Badge tone="warning">The Operational Problem</Badge>
            <h2 className="font-display text-2xl font-bold text-foreground">
              Repetitive checks erode strategic time
            </h2>
            <p className="text-sm leading-relaxed text-foreground-muted">
              Managing paid accounts across multiple clients requires frequent checks on budgets,
              bids, search terms, ad fatigue, and anomalies. Performing those sweeps manually across
              separate interfaces increases operational load and makes reactive firefighting more
              likely.
            </p>
          </div>

          <div className="lg:col-span-6 rounded-2xl border border-accent/35 bg-surface p-7 space-y-4">
            <Badge tone="accent">Proposed Solution Direction</Badge>
            <h2 className="font-display text-2xl font-bold text-foreground flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-accent" />
              Structured, approval-gated PPC workflows
            </h2>
            <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {WORKFLOWS.map((item) => (
                <li key={item} className="flex items-start gap-2 text-xs text-foreground">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-12 rounded-2xl border border-border bg-background-secondary/50 p-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <ShieldAlert className="h-5 w-5 shrink-0 text-warning mt-0.5" />
              <div>
                <h3 className="text-sm font-semibold text-foreground">
                  Status Transparency
                </h3>
                <p className="text-xs text-foreground-muted mt-0.5">
                  These capabilities describe intended future functionality. See the{" "}
                  <Link href="/#product-showcase" className="text-accent hover:underline">
                    interactive concept dashboard
                  </Link>{" "}
                  for an illustrative preview using synthetic data.
                </p>
              </div>
            </div>
            <Link
              href="/products/digital-marketing/platform/automation"
              className="text-sm font-semibold text-accent hover:underline shrink-0"
            >
              Next: Workflow Automation →
            </Link>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
