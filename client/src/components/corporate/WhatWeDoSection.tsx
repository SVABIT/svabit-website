import React from "react";
import { Code2, Cpu, Database, Workflow } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";

const CAPABILITIES = [
  {
    title: "Software Product Development",
    description: "Building scalable and practical software products.",
    icon: Code2,
  },
  {
    title: "AI & Intelligent Automation",
    description: "Applying AI and automation to reduce repetitive work and improve processes.",
    icon: Cpu,
  },
  {
    title: "Business Workflow Solutions",
    description: "Simplifying complex business operations through technology.",
    icon: Workflow,
  },
  {
    title: "Data & Digital Experiences",
    description:
      "Creating applications that turn information into useful insights and better experiences.",
    icon: Database,
  },
];

export function WhatWeDoSection() {
  return (
    <section className="border-b border-border bg-background-secondary py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              What We Do
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Technology Built Around Real Problems.
            </h2>
            <p className="text-base text-foreground-muted">
              We believe great software begins with understanding the problem, not choosing
              the technology.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CAPABILITIES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={idx * 0.05}>
                <div className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent/40">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-accent/30 bg-accent-subtle text-accent">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold text-foreground">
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
