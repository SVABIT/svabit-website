import React from "react";
import { Reveal } from "@/components/animations/Reveal";
import { Badge } from "@/components/ui/Badge";

const PHASES = [
  {
    phase: "Phase 1 — Existing Foundation",
    status: "Core Workflow",
    items: [
      "Flutter mobile app",
      "AI-powered roleplay",
      "Voice interaction & speech transcription",
      "Five-dimensional evaluation & structured feedback",
      "Learning path and gamification",
    ],
  },
  {
    phase: "Phase 2 — Product Quality",
    status: "Planned",
    items: [
      "Accent robustness validation",
      "Expert-rater comparison",
      "Scoring consistency",
      "Scenario expansion & better progress visualisation",
    ],
  },
  {
    phase: "Phase 3 — Advanced AI",
    status: "Future Research",
    items: [
      "Validated adaptive evaluation",
      "Detailed pronunciation analysis",
      "Research into tone and emotion analysis",
      "Camera-based eye-contact and posture analysis",
      "Wearable HR and HRV integration",
    ],
  },
  {
    phase: "Phase 4 — Institutional Expansion",
    status: "Future",
    items: [
      "College and trainer dashboards",
      "Learner assignment management & group analytics",
      "Organisation accounts, licensing & LMS integrations",
    ],
  },
];

export function CommuniQResearchRoadmap() {
  return (
    <section
      id="research-vision"
      className="border-b border-border bg-background py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              Research &amp; Future Vision
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Moving towards more personalised communication assessment.
            </h2>
            <p className="text-base text-foreground-muted">
              A research-driven approach to personalised feedback.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 rounded-2xl border border-border bg-surface p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-lg font-semibold text-foreground">
              Proposed Self-Learning Evaluation Model (Designed, Not Yet Empirically Validated)
            </h3>
            <Badge tone="neutral">Illustrative Behaviour</Badge>
          </div>
          <p className="mt-2 text-sm text-foreground-muted">
            Designed to periodically adapt evaluation thresholds, dimensional weights,
            scenario difficulty, and feedback prioritisation based on learner history.
          </p>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-background-secondary p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-foreground-muted">
                Earlier Practice
              </p>
              <p className="mt-1 text-sm font-medium text-foreground">
                Main improvement priority — Fluency
              </p>
            </div>
            <div className="rounded-xl border border-border bg-background-secondary p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                Later Practice
              </p>
              <p className="mt-1 text-sm font-medium text-foreground">
                Main improvement priority — Vocabulary Range
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {PHASES.map((p, idx) => (
            <Reveal key={p.phase} delay={idx * 0.05}>
              <div className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6">
                <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                  {p.status}
                </span>
                <h3 className="mt-2 font-display text-base font-semibold text-foreground">
                  {p.phase}
                </h3>
                <ul className="mt-4 space-y-2 text-xs leading-relaxed text-foreground-muted">
                  {p.items.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
