import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck, Sparkles, Workflow } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { CTASection } from "@/components/sections/CTASection";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Workflow Automation",
  description:
    "How SVABIT plans to combine deterministic automation rules, selective AI intelligence, and human approval checkpoints.",
};

const PILLARS = [
  {
    title: "Deterministic Rules",
    icon: ShieldCheck,
    desc: "Threshold alerts, budget limits, naming validation, and scheduled hygiene checks handled predictably by conventional software.",
  },
  {
    title: "Selective AI Assistance",
    icon: Sparkles,
    desc: "Synthesizing performance shifts, summarizing findings, drafting copy variations, and explaining anomalies where reasoning adds value.",
  },
  {
    title: "Human Approval Gates",
    icon: Workflow,
    desc: "Explicit review queues distinguishing AI proposals from approved execution, supported by traceable activity history.",
  },
];

export default function WorkflowAutomationPage() {
  return (
    <>
      <PageHeader
        badge="Planned Capability"
        title="Rules where predictability matters. AI where reasoning helps."
        description="SVABIT is being engineered around responsible workflow orchestration—giving agency teams clear automation boundaries and transparent approvals."
      >
        <ButtonLink href="/products/digital-marketing/early-access" size="lg">
          Request Early Access
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </ButtonLink>
      </PageHeader>

      <section className="border-b border-border/70 bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {PILLARS.map((p) => {
              const Icon = p.icon;
              return (
                <div key={p.title} className="rounded-2xl border border-border bg-surface p-6">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-subtle text-accent">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h2 className="mt-4 font-display text-xl font-semibold text-foreground">
                    {p.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-foreground-muted">{p.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="rounded-2xl border border-border bg-background-secondary/50 p-7 sm:p-9">
            <h2 className="font-display text-2xl font-bold text-foreground">
              Illustrative workflow checklist
            </h2>
            <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 text-sm text-foreground">
              {[
                "Trigger condition evaluated on schedule",
                "Client budget & safety rules checked first",
                "Clear rationale prepared alongside proposed change",
                "Reviewer approves, modifies, or dismisses",
                "Outcome and actor recorded in audit history",
                "Manual override available at every stage",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7 pt-5 border-t border-border flex justify-between items-center flex-wrap gap-3">
              <span className="text-xs text-foreground-muted">
                All automation capabilities described above are planned design concepts.
              </span>
              <Link href="/products/digital-marketing/platform/analytics" className="text-sm font-semibold text-accent hover:underline">
                Next: Marketing Analytics →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
