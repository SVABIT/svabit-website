import type { Metadata } from "next";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { CTASection } from "@/components/sections/CTASection";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { AGENCY_SCENARIOS } from "@/data/features";

export const metadata: Metadata = {
  title: "Solutions for Agencies",
  description:
    "How SVABIT's planned marketing automation platform supports digital marketing agencies and performance marketing teams.",
};

export default function SolutionsAgenciesPage() {
  return (
    <>
      <PageHeader
        badge="Built for Agencies — Not an Agency"
        title="Software designed around how agencies actually operate."
        description="SVABIT does not manage campaigns for clients. We build software aimed at helping existing digital marketing agencies manage multiple accounts, monitor performance, and scale responsibly."
      >
        <ButtonLink href="/products/digital-marketing/early-access" size="lg">
          Join Product Discovery
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </ButtonLink>
      </PageHeader>

      <section id="performance-teams" className="border-b border-border/70 bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
                Illustrative agency scenarios
              </h2>
              <p className="mt-2 text-sm text-foreground-muted">
                These examples illustrate intended workflows—not real customer case studies.
              </p>
            </div>
            <Badge tone="neutral">Illustrative Scenarios</Badge>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {AGENCY_SCENARIOS.map((sc) => (
              <div key={sc.id} className="rounded-2xl border border-border bg-surface p-6 sm:p-7 flex flex-col">
                <div className="flex items-center justify-between gap-2">
                  <Badge tone="accent">{sc.role}</Badge>
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-foreground">{sc.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground-muted">{sc.challenge}</p>

                <div className="mt-5 rounded-xl border border-border bg-background/70 p-4 space-y-2">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-accent">
                    Envisioned Flow
                  </div>
                  {sc.workflow.map((step) => (
                    <div key={step} className="flex items-start gap-2 text-xs text-foreground">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                      <span>{step}</span>
                    </div>
                  ))}
                </div>

                <p className="mt-4 pt-3 border-t border-border text-xs font-medium text-foreground">
                  Intended outcome:{" "}
                  <span className="font-normal text-foreground-muted">{sc.outcome}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
