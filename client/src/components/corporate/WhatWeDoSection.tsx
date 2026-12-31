"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { Reveal } from "@/components/animations/Reveal";

const PILLARS = [
  {
    num: "01",
    title: "Software Engineering",
    description:
      "Modular, maintainable architectures engineered to scale across real-world business operations.",
    visual: "modules",
  },
  {
    num: "02",
    title: "Artificial Intelligence",
    description:
      "Connected intelligence that processes context, evaluates patterns, and surfaces actionable insights.",
    visual: "nodes",
  },
  {
    num: "03",
    title: "Workflow Automation",
    description:
      "Streamlined digital pipelines that eliminate repetitive manual effort with human-in-the-loop control.",
    visual: "flow",
  },
] as const;

export function WhatWeDoSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="border-b border-border bg-background-secondary py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              Technology With Purpose
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Technology Without Boundaries.
            </h2>
            <p className="text-base leading-relaxed text-foreground-muted">
              We believe great software begins with understanding the problem, not
              choosing the technology.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PILLARS.map((pillar, idx) => (
            <Reveal key={pillar.num} delay={idx * 0.08}>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-border bg-surface p-6">
                <div>
                  <span className="font-display text-xs font-bold text-accent">
                    {pillar.num}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-semibold text-foreground">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
                    {pillar.description}
                  </p>
                </div>

                {/* Original Visual Composition */}
                <div
                  className="mt-6 flex h-28 items-center justify-center rounded-xl border border-border bg-background-secondary p-4"
                  aria-hidden="true"
                >
                  {pillar.visual === "modules" && (
                    <div className="grid grid-cols-3 gap-2">
                      {[0, 1, 2].map((m) => (
                        <motion.div
                          key={m}
                          initial={prefersReducedMotion ? undefined : { y: 8, opacity: 0.4 }}
                          whileInView={prefersReducedMotion ? undefined : { y: 0, opacity: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.4, delay: m * 0.1 }}
                          className="h-10 w-10 rounded-lg border border-accent/40 bg-accent-subtle"
                        />
                      ))}
                    </div>
                  )}

                  {pillar.visual === "nodes" && (
                    <svg viewBox="0 0 180 70" className="h-full w-full" fill="none">
                      <line x1="30" y1="35" x2="90" y2="18" stroke="#D2FA52" strokeOpacity="0.45" strokeWidth="1.5" />
                      <line x1="30" y1="35" x2="90" y2="52" stroke="#D2FA52" strokeOpacity="0.45" strokeWidth="1.5" />
                      <line x1="90" y1="18" x2="150" y2="35" stroke="#D2FA52" strokeOpacity="0.45" strokeWidth="1.5" />
                      <line x1="90" y1="52" x2="150" y2="35" stroke="#D2FA52" strokeOpacity="0.45" strokeWidth="1.5" />
                      <circle cx="30" cy="35" r="6" fill="#252A23" stroke="#D2FA52" strokeWidth="1.5" />
                      <circle cx="90" cy="18" r="6" fill="#252A23" stroke="#D2FA52" strokeWidth="1.5" />
                      <circle cx="90" cy="52" r="6" fill="#252A23" stroke="#D2FA52" strokeWidth="1.5" />
                      <circle cx="150" cy="35" r="7" fill="#D2FA52" />
                    </svg>
                  )}

                  {pillar.visual === "flow" && (
                    <div className="flex items-center gap-2 text-[11px] font-medium text-foreground-muted">
                      <span className="rounded-md border border-border bg-surface px-2.5 py-1 text-foreground">
                        Trigger
                      </span>
                      <span className="text-accent">→</span>
                      <span className="rounded-md border border-accent/40 bg-accent-subtle px-2.5 py-1 text-accent">
                        Process
                      </span>
                      <span className="text-accent">→</span>
                      <span className="rounded-md border border-border bg-surface px-2.5 py-1 text-foreground">
                        Output
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
