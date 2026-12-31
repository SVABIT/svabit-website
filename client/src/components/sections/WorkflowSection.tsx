"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Brain,
  CheckCircle2,
  Database,
  GitBranch,
  LineChart,
  Pause,
  Play,
  ShieldCheck,
} from "lucide-react";
import { WORKFLOW_STAGES, WorkflowStage } from "@/data/features";
import { HeroOpsDiagram } from "@/components/illustrations/HeroOpsDiagram";
import { Reveal } from "@/components/animations/Reveal";
import { cn } from "@/lib/utils/cn";

const STAGE_ICONS: Record<
  WorkflowStage["id"],
  React.ComponentType<{ className?: string }>
> = {
  connect: Database,
  understand: Brain,
  plan: GitBranch,
  act: ShieldCheck,
  learn: LineChart,
};

function StageVisual({ stage }: { stage: WorkflowStage }) {
  const Icon = STAGE_ICONS[stage.id];
  return (
    <div className="rounded-2xl border border-border bg-background/80 p-6 sm:p-7">
      <div className="flex items-center justify-between gap-3 border-b border-border pb-4">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent/35 bg-accent-subtle text-accent">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-accent">
              Stage {stage.step} · {stage.metricLabel}
            </div>
            <div className="font-display text-lg font-semibold text-foreground">
              {stage.title}
            </div>
          </div>
        </div>
        <span className="rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-foreground-muted">
          {stage.metricValue}
        </span>
      </div>

      <p className="mt-5 text-sm leading-relaxed text-foreground-muted">
        {stage.description}
      </p>

      <div className="mt-6 grid grid-cols-1 gap-2.5">
        {stage.highlights.map((item, idx) => (
          <div
            key={item}
            className="flex items-center justify-between rounded-xl border border-border bg-surface px-4 py-3"
          >
            <span className="flex items-center gap-2.5 text-sm font-medium text-foreground">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              {item}
            </span>
            <span className="text-[11px] font-mono text-foreground-muted">0{idx + 1}</span>
          </div>
        ))}
      </div>

      {/* Stage progress visualization */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center gap-1.5">
          {WORKFLOW_STAGES.map((s) => {
            const currentIdx = WORKFLOW_STAGES.findIndex((x) => x.id === stage.id);
            const sIdx = WORKFLOW_STAGES.findIndex((x) => x.id === s.id);
            return (
              <div
                key={s.id}
                className={cn(
                  "h-1.5 flex-1 rounded-full transition-colors",
                  sIdx <= currentIdx ? "bg-accent" : "bg-border"
                )}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function WorkflowSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);

  useEffect(() => {
    if (!autoPlay) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setAutoPlay(false);
      return;
    }
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % WORKFLOW_STAGES.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [autoPlay]);

  const activeStage = WORKFLOW_STAGES[activeIndex];

  return (
    <section className="border-b border-border/70 bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              Operating Lifecycle
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              From marketing data to meaningful action.
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setAutoPlay((p) => !p)}
            className="inline-flex items-center gap-2 self-start rounded-lg border border-border bg-surface px-3 py-2 text-xs font-medium text-foreground transition-colors hover:bg-surface-elevated cursor-pointer"
          >
            {autoPlay ? (
              <>
                <Pause className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                Pause Cycle
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                Auto-Cycle Stages
              </>
            )}
          </button>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: Vertical Interactive Stage Selector */}
          <div
            role="tablist"
            aria-label="Marketing workflow stages"
            className="lg:col-span-5 space-y-2.5"
          >
            {WORKFLOW_STAGES.map((stage, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setActiveIndex(idx);
                    setAutoPlay(false);
                  }}
                  className={cn(
                    "w-full rounded-xl border p-4 text-left transition-all cursor-pointer",
                    isSelected
                      ? "border-accent/50 bg-accent-subtle/50 shadow-sm"
                      : "border-border bg-surface/50 hover:bg-surface hover:border-foreground-muted/30"
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span
                        className={cn(
                          "font-mono text-xs font-semibold",
                          isSelected ? "text-accent" : "text-foreground-muted"
                        )}
                      >
                        {stage.step}
                      </span>
                      <span className="font-display text-base font-semibold text-foreground">
                        {stage.title}
                      </span>
                    </div>
                    <span className="text-[11px] text-foreground-muted hidden sm:inline">
                      {stage.tagline}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Animated Detail Panel */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStage.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                <StageVisual stage={activeStage} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="mt-16">
          <HeroOpsDiagram />
        </div>
      </div>
    </section>
  );
}
