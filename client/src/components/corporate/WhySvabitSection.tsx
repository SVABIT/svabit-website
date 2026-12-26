import React from "react";
import { Compass, Cpu, Lightbulb, RefreshCw } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";

const PRINCIPLES = [
  {
    title: "Problem-first thinking",
    description:
      "We start by understanding real operational bottlenecks before writing a single line of code.",
    icon: Compass,
  },
  {
    title: "Product-driven innovation",
    description:
      "We build proprietary, maintainable software products rather than one-off agency services.",
    icon: Lightbulb,
  },
  {
    title: "Practical AI and automation",
    description:
      "We apply AI where it genuinely reduces manual effort and improves decision-making.",
    icon: Cpu,
  },
  {
    title: "Continuous improvement",
    description:
      "We iterate closely with early users, validate assumptions, and refine every release.",
    icon: RefreshCw,
  },
];

export function WhySvabitSection() {
  return (
    <section className="border-b border-border bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              Why SVABiT?
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Built on Clarity, Not Hype.
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PRINCIPLES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={idx * 0.05}>
                <div className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-background-secondary text-accent">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-base font-semibold text-foreground">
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
