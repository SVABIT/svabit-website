"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Reveal } from "@/components/animations/Reveal";
import { cn } from "@/lib/utils/cn";

const CAPABILITIES = [
  {
    id: "product-dev",
    num: "01",
    title: "Software Product Development",
    description:
      "End-to-end engineering of scalable, maintainable software products designed around real user workflows.",
    demo: "Code Modules → API Layer → Unified Product UI",
  },
  {
    id: "ai-solutions",
    num: "02",
    title: "AI-Powered Solutions",
    description:
      "Practical application of language, speech, and analytical models where they measurably improve outcomes.",
    demo: "Context Input → Model Evaluation → Structured Insight",
  },
  {
    id: "process-automation",
    num: "03",
    title: "Business Process Automation",
    description:
      "Transforming repetitive operational tasks into reliable, human-approved automated pipelines.",
    demo: "Signal Detection → Rule Engine → Human Approval",
  },
  {
    id: "digital-platforms",
    num: "04",
    title: "Intelligent Digital Platforms",
    description:
      "Multi-tenant, data-driven platforms built to support agencies, learners, and growing teams.",
    demo: "Data Ingestion → Analytics Core → Role-Based Workspace",
  },
];

export function CapabilitiesAccordionSection() {
  const [openId, setOpenId] = useState<string>("product-dev");
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="border-b border-border bg-background-secondary py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              Software Capabilities
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Engineered for real-world complexity.
            </h2>
          </div>
        </Reveal>

        <div className="mt-10 divide-y divide-border border-y border-border">
          {CAPABILITIES.map((cap) => {
            const isOpen = openId === cap.id;
            return (
              <div key={cap.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? "" : cap.id)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <span className="font-display text-sm font-bold text-accent">
                      {cap.num}
                    </span>
                    <span className="font-display text-lg font-semibold text-foreground sm:text-xl">
                      {cap.title}
                    </span>
                  </div>
                  <ChevronDown
                    className={cn(
                      "h-5 w-5 shrink-0 text-foreground-muted transition-transform",
                      isOpen && "rotate-180 text-accent"
                    )}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={prefersReducedMotion ? undefined : { height: 0, opacity: 0 }}
                      animate={prefersReducedMotion ? undefined : { height: "auto", opacity: 1 }}
                      exit={prefersReducedMotion ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="pb-6 pl-9 space-y-3">
                        <p className="text-sm leading-relaxed text-foreground-muted">
                          {cap.description}
                        </p>
                        <div className="inline-block rounded-lg border border-accent/30 bg-accent-subtle/40 px-3.5 py-2 font-mono text-xs text-accent">
                          {cap.demo}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
