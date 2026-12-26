import React from "react";
import {
  Activity,
  CheckCircle2,
  Eye,
  FileSearch,
  Lock,
  ShieldCheck,
  Sliders,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { Badge } from "@/components/ui/Badge";

const SAFEGUARD_STEPS = [
  { step: "01", title: "Anomaly Detected", detail: "Pacing or CPA shift flagged against baseline.", icon: Activity },
  { step: "02", title: "Recommendation Drafted", detail: "AI prepares explanation & proposed scope.", icon: Sparkles },
  { step: "03", title: "Rules Validated", detail: "Deterministic budget & overlap checks run.", icon: ShieldCheck },
  { step: "04", title: "Human Approval", detail: "Account lead reviews, approves, or dismisses.", icon: UserCheck },
  { step: "05", title: "Action Recorded", detail: "Simulated decision logged with full context.", icon: CheckCircle2 },
];

const PRINCIPLES = [
  { title: "Configurable Boundaries", desc: "Clear spend caps and threshold limits.", icon: Sliders },
  { title: "Explainable Proposals", desc: "Every suggestion shows its underlying rationale.", icon: FileSearch },
  { title: "Role-Based Access", desc: "Envisioned controls for reviewers and teams.", icon: Lock },
  { title: "Full Audit Visibility", desc: "Traceable history of reviews and decisions.", icon: Eye },
];

export function HumanControlSection() {
  return (
    <section className="border-b border-border/70 bg-background-secondary/40 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              Responsible Automation
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Automation does the heavy lifting. You stay in control.
            </h2>
            <p className="mt-4 text-base text-foreground-muted">
              These safeguards represent SVABIT&apos;s planned product design principles—not
              certified production controls.
            </p>
          </div>
          <Badge tone="neutral" className="self-start">
            Human-in-the-loop by design
          </Badge>
        </Reveal>

        {/* Horizontal 5-step flow */}
        <div className="mt-12 grid grid-cols-1 gap-3 md:grid-cols-5">
          {SAFEGUARD_STEPS.map((s, idx) => {
            const Icon = s.icon;
            return (
              <Reveal key={s.step} delay={idx * 0.05}>
                <div className="h-full rounded-xl border border-border bg-surface p-4 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-accent">{s.step}</span>
                      <Icon className="h-4 w-4 text-accent" aria-hidden="true" />
                    </div>
                    <h3 className="mt-3 text-sm font-semibold text-foreground">{s.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-foreground-muted">{s.detail}</p>
                  </div>
                  <div className="mt-4 h-1 w-full rounded-full bg-background-secondary overflow-hidden">
                    <div
                      className="h-full rounded-full bg-accent"
                      style={{ width: `${(idx + 1) * 20}%` }}
                    />
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Principles row */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PRINCIPLES.map((p, idx) => {
            const Icon = p.icon;
            return (
              <Reveal key={p.title} delay={idx * 0.04}>
                <div className="flex items-start gap-3 rounded-xl border border-border bg-background/70 p-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent-subtle text-accent">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">{p.title}</h3>
                    <p className="mt-0.5 text-xs text-foreground-muted">{p.desc}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
