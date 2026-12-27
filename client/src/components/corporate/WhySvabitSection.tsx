import React from "react";
import { Reveal } from "@/components/animations/Reveal";

const PRINCIPLES = [
  {
    num: "01",
    title: "Problem-First Thinking",
    description:
      "We start by understanding real operational bottlenecks before writing a single line of code.",
  },
  {
    num: "02",
    title: "Product-Driven Innovation",
    description:
      "We build proprietary, maintainable software products rather than one-off agency services.",
  },
  {
    num: "03",
    title: "Practical AI & Automation",
    description:
      "We apply AI where it genuinely reduces manual effort and improves decision-making.",
  },
  {
    num: "04",
    title: "Continuous Improvement",
    description:
      "We iterate closely with early users, validate assumptions, and refine every release.",
  },
];

export function WhySvabitSection() {
  return (
    <section className="border-b border-border bg-background-secondary py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              Why SVABiT?
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Built With Purpose. Driven By Innovation.
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {PRINCIPLES.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 0.05}>
              <div className="border-t-2 border-accent/40 pt-5">
                <span className="font-display text-xs font-bold text-accent">
                  {item.num}
                </span>
                <h3 className="mt-2 font-display text-lg font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
