import React from "react";
import { Reveal } from "@/components/animations/Reveal";

const CAPABILITIES = [
  {
    num: "01",
    title: "Software Product Development",
    description: "Building scalable, practical software products that address real-world needs.",
  },
  {
    num: "02",
    title: "AI & Intelligent Automation",
    description:
      "Applying artificial intelligence and automation to simplify repetitive work and improve processes.",
  },
  {
    num: "03",
    title: "Business Workflow Solutions",
    description:
      "Transforming complex business operations into streamlined digital workflows.",
  },
  {
    num: "04",
    title: "Data & Digital Experiences",
    description:
      "Building applications and interfaces that turn information into useful insights and better user experiences.",
  },
];

export function WhatWeDoSection() {
  return (
    <section className="border-b border-border bg-background-secondary py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="space-y-3 lg:sticky lg:top-24">
                <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                  What We Do
                </p>
                <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  Technology Built Around Real Problems.
                </h2>
                <p className="text-base leading-relaxed text-foreground-muted">
                  We believe great software begins with understanding the problem, not
                  choosing the technology.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7 divide-y divide-border border-y border-border">
            {CAPABILITIES.map((item, idx) => (
              <Reveal key={item.num} delay={idx * 0.05}>
                <div className="flex flex-col gap-2 py-6 sm:flex-row sm:items-start sm:gap-6">
                  <span className="font-display text-sm font-bold text-accent sm:w-10 sm:shrink-0">
                    {item.num}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-foreground-muted">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
