import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BarChart3, CheckCircle2, FileText } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { CTASection } from "@/components/sections/CTASection";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Marketing Analytics",
  description:
    "Unified KPI visibility, spend and conversion analysis, and review-ready client reporting envisioned for digital marketing agencies.",
};

export default function MarketingAnalyticsPage() {
  return (
    <>
      <PageHeader
        badge="Planned Capability"
        title="Unified visibility without spreadsheet assembly."
        description="Intended to bring spend, conversions, CPA, ROAS, and concise client-ready summaries together into one consistent reporting workflow."
      >
        <ButtonLink href="/#product-showcase" size="lg">
          Explore Concept Dashboard
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </ButtonLink>
      </PageHeader>

      <section className="border-b border-border/70 bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-border bg-surface p-7">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-subtle text-accent">
              <BarChart3 className="h-5 w-5" />
            </span>
            <h2 className="mt-4 font-display text-2xl font-bold text-foreground">
              Core KPI Monitoring
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
              Track spend trends, conversions, click-through rate, cost per acquisition, and return
              on ad spend across channels with clear period-over-period context.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-foreground">
              {[
                "Client-specific KPI views",
                "Cross-channel spend & conversion breakdown",
                "Early anomaly and variance flags",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-7">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-subtle text-accent">
              <FileText className="h-5 w-5" />
            </span>
            <h2 className="mt-4 font-display text-2xl font-bold text-foreground">
              Client-Ready Reporting
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
              Replace repetitive monthly slide building with structured performance snapshots and
              reviewable summary narratives.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-foreground">
              {[
                "AI-assisted narrative drafts for human editing",
                "Consistent reporting formats across clients",
                "Planned exportable reporting workflows",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 flex items-center justify-between rounded-xl border border-border bg-background-secondary/50 px-6 py-4 flex-wrap gap-3">
            <span className="text-xs text-foreground-muted">
              Analytics features above represent envisioned capabilities, not yet in production.
            </span>
            <Link href="/products/digital-marketing/solutions/agencies" className="text-sm font-semibold text-accent hover:underline">
              Explore Solutions for Agencies →
            </Link>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
