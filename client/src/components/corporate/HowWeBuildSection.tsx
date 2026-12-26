import React from "react";
import { Reveal } from "@/components/animations/Reveal";

const STEPS = [
  {
    step: "01",
    title: "Discover",
    description: "Understand real-world problems and identify opportunities.",
  },
  {
    step: "02",
    title: "Validate",
    description: "Research users, evaluate requirements and validate ideas before development.",
  },
  {
    step: "03",
    title: "Build",
    description: "Design and engineer practical, scalable software solutions.",
  },
  {
    step: "04",
    title: "Improve",
    description: "Test, collect feedback and continuously improve the product.",
  },
];

export function HowWeBuildSection() {
  return (
    <section
      id="how-we-build"
      className="border-b border-border bg-background-secondary py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              How We Build
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              From Problems to Products.
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((item, idx) => (
            <Reveal key={item.step} delay={idx * 0.06}>
              <div className="relative flex h-full flex-col rounded-2xl border border-border bg-surface p-6">
                <span className="font-display text-sm font-bold text-accent">
                  {item.step}
                </span>
                <h3 className="mt-3 font-display text-xl font-semibold text-foreground">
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
