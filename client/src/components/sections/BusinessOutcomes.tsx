import React from "react";
import {
  Compass,
  Eye,
  FileSpreadsheet,
  Radar,
  Repeat2,
  ShieldCheck,
  SlidersHorizontal,
} from "lucide-react";
import { BUSINESS_OUTCOMES, BusinessOutcome } from "@/data/features";
import { Reveal } from "@/components/animations/Reveal";

const ICON_MAP: Record<
  BusinessOutcome["iconName"],
  React.ComponentType<{ className?: string }>
> = {
  Repeat2,
  Eye,
  Radar,
  SlidersHorizontal,
  FileSpreadsheet,
  ShieldCheck,
  Compass,
};

export function BusinessOutcomes() {
  return (
    <section className="border-b border-border/70 bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">
            Intended Agency Outcomes
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Scale your operations, not your complexity.
          </h2>
          <p className="mt-4 text-base text-foreground-muted">
            Practical benefits our platform is designed to deliver—focused on clarity, consistency,
            and strategic capacity rather than unverified claims.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {BUSINESS_OUTCOMES.map((item, idx) => {
            const Icon = ICON_MAP[item.iconName];
            return (
              <Reveal key={item.id} delay={idx * 0.04}>
                <div className="h-full rounded-xl border border-border bg-surface/70 p-6 transition-colors hover:border-accent/40 hover:bg-surface">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-background-secondary text-accent">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
