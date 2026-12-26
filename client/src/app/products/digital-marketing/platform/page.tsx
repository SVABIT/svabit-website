import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { CTASection } from "@/components/sections/CTASection";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { LONG_TERM_MODULES } from "@/data/features";
import { PRODUCT_CONFIG } from "@/config/product";

export const metadata: Metadata = {
  title: "Platform Overview",
  description:
    "Explore the complete envisioned product architecture of SVABIT's Marketing Automation Platform for digital marketing agencies.",
};

const SYSTEM_FLOW = [
  "Agency Workspace",
  "Client Context & Connected Data",
  "Intelligence & Automation",
  "Human Approval",
  "Marketing Operations",
  "Performance Feedback",
];

const CAPABILITY_LINKS = [
  {
    title: "Paid Advertising Automation",
    href: "/platform/paid-advertising",
    summary: "Campaign monitoring, budget pacing, search terms, and reviewable optimizations.",
  },
  {
    title: "Workflow Automation",
    href: "/platform/automation",
    summary: "Deterministic rule triggers paired with AI recommendations and approval gates.",
  },
  {
    title: "Marketing Analytics",
    href: "/platform/analytics",
    summary: "Consolidated KPI tracking, spend analysis, and structured client summaries.",
  },
];

export default function PlatformPage() {
  return (
    <>
      <PageHeader
        badge="Envisioned Product Ecosystem"
        title="One unified operating layer for modern agencies."
        description={`${PRODUCT_CONFIG.name} is being designed to connect client context, campaign operations, analytics, and human-approved automation inside a single workspace.`}
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/products/digital-marketing/early-access" size="lg">
            Request Early Access
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
          <ButtonLink href="/#product-showcase" variant="secondary" size="lg">
            View Concept Dashboard
          </ButtonLink>
        </div>
      </PageHeader>

      {/* System Flow Visualization */}
      <section className="border-b border-border/70 bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
            How the system fits together
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-foreground-muted">
            Conceptual data and approval loop — designed for clarity without requiring deep
            technical overhead.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6">
            {SYSTEM_FLOW.map((step, idx) => (
              <div
                key={step}
                className="relative rounded-xl border border-border bg-surface p-4 flex flex-col justify-between"
              >
                <span className="font-mono text-xs font-semibold text-accent">0{idx + 1}</span>
                <p className="mt-3 text-sm font-semibold text-foreground leading-snug">{step}</p>
              </div>
            ))}
          </div>

          {/* Dedicated capability pages */}
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
            {CAPABILITY_LINKS.map((cap) => (
              <Link
                key={cap.href}
                href={cap.href}
                className="group rounded-xl border border-border bg-surface p-6 transition-colors hover:border-accent/50"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-lg font-semibold text-foreground">
                    {cap.title}
                  </h3>
                  <ArrowUpRight className="h-4 w-4 text-accent transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <p className="mt-2 text-sm text-foreground-muted">{cap.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Long-Term Modules */}
      <section className="border-b border-border/70 bg-background-secondary/40 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
                Long-Term Platform Modules
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-foreground-muted">
                These eight modules represent SVABIT&apos;s long-term vision, not currently
                implemented production functionality.
              </p>
            </div>
            <Badge tone="neutral">Roadmap Direction</Badge>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {LONG_TERM_MODULES.map((mod) => (
              <div
                key={mod.id}
                className="rounded-xl border border-border bg-surface p-5 flex flex-col"
              >
                <span className="font-mono text-xs font-semibold text-accent">{mod.number}</span>
                <h3 className="mt-2 font-display text-base font-semibold text-foreground">
                  {mod.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-foreground-muted">
                  {mod.summary}
                </p>
                <ul className="mt-4 space-y-1.5 border-t border-border pt-3 text-xs text-foreground">
                  {mod.capabilities.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
