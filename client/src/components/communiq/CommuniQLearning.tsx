import React from "react";
import { Award, Flame, Layers, ListChecks, Trophy, Zap } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";

const MECHANISMS = [
  { label: "Learning roadmap", icon: Layers },
  { label: "Progressive levels", icon: ListChecks },
  { label: "Experience points (XP)", icon: Zap },
  { label: "Streaks", icon: Flame },
  { label: "Badges", icon: Award },
  { label: "Leaderboards & weekly contests", icon: Trophy },
];

export function CommuniQLearning() {
  return (
    <section className="border-b border-border bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              Learning &amp; Gamification
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Make progress visible.
            </h2>
            <p className="text-base text-foreground-muted">
              Turn consistent practice into a structured learning journey with guided
              milestones, knowledge checks, and practice history.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MECHANISMS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.label} delay={idx * 0.04}>
                <div className="flex items-center gap-3.5 rounded-xl border border-border bg-surface p-5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-accent/30 bg-accent-subtle text-accent">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="font-display text-sm font-semibold text-foreground">
                    {item.label}
                  </span>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
