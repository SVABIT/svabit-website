"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Activity,
  BarChart3,
  Bell,
  Brain,
  CheckCircle2,
  Database,
  FileText,
  GitBranch,
  Layers,
  Pause,
  Play,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";

const TOP_SOURCES = [
  { id: "brand", label: "Brand Rules", icon: Layers },
  { id: "history", label: "Performance", icon: Activity },
  { id: "goals", label: "Client Goals", icon: Target },
  { id: "feeds", label: "Ad Feeds", icon: Database },
  { id: "conversions", label: "Conversions", icon: BarChart3 },
];

const ENGINE_STAGES = [
  {
    id: "connect",
    step: "01",
    label: "Connect",
    caption: "Unifying client context & account signals",
    sourceIndex: 0,
    outputIndex: 0,
    icon: Database,
  },
  {
    id: "understand",
    step: "02",
    label: "Understand",
    caption: "Spotting pacing shifts & anomalies early",
    sourceIndex: 1,
    outputIndex: 1,
    icon: Brain,
  },
  {
    id: "plan",
    step: "03",
    label: "Plan",
    caption: "Drafting goal-aligned campaign proposals",
    sourceIndex: 2,
    outputIndex: 2,
    icon: GitBranch,
  },
  {
    id: "approve",
    step: "04",
    label: "Approve",
    caption: "Running rules & awaiting human sign-off",
    sourceIndex: 3,
    outputIndex: 3,
    icon: ShieldCheck,
  },
  {
    id: "report",
    step: "05",
    label: "Report",
    caption: "Synthesizing clear client-ready insights",
    sourceIndex: 4,
    outputIndex: 4,
    icon: Sparkles,
  },
];

const BOTTOM_DESTINATIONS = [
  { id: "google-ads", label: "Google Ads", tag: "Research", icon: TrendingUp },
  { id: "alerts", label: "Pacing Alerts", tag: "Output", icon: Bell },
  { id: "meta-ads", label: "Meta Ads", tag: "Planned", icon: Sparkles },
  { id: "actions", label: "Approved Actions", tag: "Output", icon: CheckCircle2 },
  { id: "analytics", label: "Analytics & Reports", tag: "Output", icon: BarChart3 },
];

export function HeroOpsDiagram() {
  const [activeStage, setActiveStage] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setIsPlaying(false);
    }
  }, []);

  useEffect(() => {
    if (!isPlaying) return;
    const id = window.setInterval(() => {
      setActiveStage((prev) => (prev + 1) % ENGINE_STAGES.length);
    }, 2200);
    return () => window.clearInterval(id);
  }, [isPlaying]);

  const current = ENGINE_STAGES[activeStage];

  return (
    <div className="relative overflow-hidden rounded-3xl border border-border bg-surface/65 p-5 sm:p-8 lg:p-10 shadow-2xl">
      {/* Subtle ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dot-pattern opacity-25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full theme-glow opacity-75"
      />

      {/* Minimal top bar */}
      <div className="relative z-10 mb-6 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="flex h-6 w-6 items-center justify-center rounded-md border border-accent/40 bg-accent-subtle"
          >
            <span className="h-2 w-2 rotate-45 bg-accent" />
          </span>
          <span className="text-xs font-semibold tracking-wider uppercase text-foreground">
            SVABIT Flow Engine
          </span>
        </div>
        <span className="rounded-full border border-border bg-background/80 px-3 py-1 text-[11px] font-medium text-foreground-muted">
          Conceptual Motion Preview
        </span>
      </div>

      {/* TIER 1: Client Inputs (Horizontal row) */}
      <div className="relative z-10">
        <p className="mb-3 text-center text-[10px] font-semibold uppercase tracking-[0.2em] text-foreground-muted">
          Client Context &amp; Live Signals
        </p>
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-2.5 sm:grid-cols-5 sm:gap-3">
          {TOP_SOURCES.map((source, idx) => {
            const Icon = source.icon;
            const isHighlighted = current.sourceIndex === idx;
            return (
              <div
                key={source.id}
                className={cn(
                  "flex items-center justify-center gap-2 rounded-full border px-4 py-2.5 text-xs font-semibold transition-all duration-500",
                  isHighlighted
                    ? "border-accent bg-accent-subtle text-foreground shadow-[0_0_24px_-6px_var(--accent-glow)]"
                    : "border-border bg-background/80 text-foreground-muted"
                )}
              >
                <Icon
                  className={cn(
                    "h-3.5 w-3.5 shrink-0 transition-colors",
                    isHighlighted ? "text-accent" : "text-foreground-muted"
                  )}
                  aria-hidden="true"
                />
                <span className="truncate">{source.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Animated SVG convergence beams (Top -> Center) */}
      <div className="relative z-0 mx-auto hidden h-12 max-w-5xl sm:block" aria-hidden="true">
        <svg
          viewBox="0 0 1000 56"
          preserveAspectRatio="none"
          className="h-full w-full overflow-visible"
        >
          {[100, 300, 500, 700, 900].map((x, idx) => {
            const active = current.sourceIndex === idx;
            return (
              <g key={x}>
                <path
                  d={`M ${x} 0 C ${x} 28, 500 22, 500 56`}
                  fill="none"
                  stroke={active ? "var(--accent)" : "var(--border)"}
                  strokeOpacity={active ? 0.9 : 0.6}
                  strokeWidth={active ? 2 : 1.2}
                  className={active && isPlaying ? "animate-dash-flow" : undefined}
                />
                {active && (
                  <circle cx={x} cy={3} r={3.5} fill="var(--accent)" />
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Mobile vertical gap */}
      <div className="h-5 sm:hidden" aria-hidden="true" />

      {/* TIER 2: Sculptural Center Engine Bar */}
      <div className="relative z-10 mx-auto max-w-5xl rounded-2xl border border-accent/45 bg-background/95 p-4 sm:p-6 shadow-[0_0_50px_-18px_var(--accent-glow)]">
        {/* Progress beam across top edge */}
        <div
          aria-hidden="true"
          className="absolute inset-x-4 top-0 h-[2px] overflow-hidden rounded-full bg-border/60"
        >
          <motion.div
            className="h-full bg-accent"
            animate={{ width: `${((activeStage + 1) / ENGINE_STAGES.length) * 100}%` }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          />
        </div>

        {/* 5-Stage Horizontal Pipeline */}
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5 sm:gap-3">
          {ENGINE_STAGES.map((stage, idx) => {
            const Icon = stage.icon;
            const isActive = idx === activeStage;
            const isPast = idx < activeStage;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setActiveStage(idx)}
                className={cn(
                  "group relative flex flex-col items-center justify-center rounded-xl border px-3 py-4 sm:py-5 text-center transition-all duration-300 cursor-pointer",
                  isActive
                    ? "border-accent bg-accent-subtle shadow-[0_0_28px_-8px_var(--accent-glow)]"
                    : isPast
                    ? "border-accent/25 bg-surface/90"
                    : "border-border bg-surface/50 hover:bg-surface"
                )}
              >
                <span
                  className={cn(
                    "mb-2 flex h-9 w-9 items-center justify-center rounded-xl border transition-colors",
                    isActive
                      ? "border-accent bg-accent text-accent-foreground"
                      : isPast
                      ? "border-accent/40 bg-accent-subtle text-accent"
                      : "border-border bg-background-secondary text-foreground-muted group-hover:text-foreground"
                  )}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="font-mono text-[10px] font-semibold text-foreground-muted">
                  {stage.step}
                </span>
                <span
                  className={cn(
                    "mt-0.5 font-display text-sm font-bold tracking-tight",
                    isActive ? "text-foreground" : "text-foreground/80"
                  )}
                >
                  {stage.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Live stage caption strip */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border/80 pt-3.5">
          <div className="flex items-center gap-2 text-xs">
            <span
              className={cn(
                "h-2 w-2 rounded-full bg-accent",
                isPlaying && "animate-pulse"
              )}
              aria-hidden="true"
            />
            <AnimatePresence mode="wait">
              <motion.span
                key={current.id}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.22 }}
                className="font-medium text-foreground"
              >
                {current.label}:{" "}
                <span className="font-normal text-foreground-muted">{current.caption}</span>
              </motion.span>
            </AnimatePresence>
          </div>
          <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-medium text-accent">
            <FileText className="h-3 w-3" aria-hidden="true" />
            Human-in-the-loop
          </span>
        </div>
      </div>

      {/* Animated SVG divergence beams (Center -> Bottom) */}
      <div className="relative z-0 mx-auto hidden h-12 max-w-5xl sm:block" aria-hidden="true">
        <svg
          viewBox="0 0 1000 56"
          preserveAspectRatio="none"
          className="h-full w-full overflow-visible"
        >
          {[100, 300, 500, 700, 900].map((x, idx) => {
            const active = current.outputIndex === idx;
            return (
              <g key={x}>
                <path
                  d={`M 500 0 C 500 28, ${x} 24, ${x} 56`}
                  fill="none"
                  stroke={active ? "var(--accent)" : "var(--border)"}
                  strokeOpacity={active ? 0.9 : 0.6}
                  strokeWidth={active ? 2 : 1.2}
                  className={active && isPlaying ? "animate-dash-flow" : undefined}
                />
                {active && (
                  <circle cx={x} cy={52} r={3.5} fill="var(--accent)" />
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Mobile vertical gap */}
      <div className="h-5 sm:hidden" aria-hidden="true" />

      {/* TIER 3: Channels & Agency Outputs */}
      <div className="relative z-10 pb-10 sm:pb-6">
        <p className="mb-3 text-center text-[10px] font-semibold uppercase tracking-[0.2em] text-foreground-muted">
          Planned Channels &amp; Agency Outcomes
        </p>
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-2.5 sm:grid-cols-5 sm:gap-3">
          {BOTTOM_DESTINATIONS.map((dest, idx) => {
            const Icon = dest.icon;
            const isHighlighted = current.outputIndex === idx;
            return (
              <div
                key={dest.id}
                className={cn(
                  "flex flex-col items-center justify-center rounded-xl border px-3 py-3 text-center transition-all duration-500",
                  isHighlighted
                    ? "border-accent bg-accent-subtle shadow-[0_0_24px_-6px_var(--accent-glow)]"
                    : "border-border bg-background/80"
                )}
              >
                <Icon
                  className={cn(
                    "h-4 w-4 transition-colors",
                    isHighlighted ? "text-accent" : "text-foreground-muted"
                  )}
                  aria-hidden="true"
                />
                <span className="mt-1.5 text-xs font-semibold text-foreground">{dest.label}</span>
                <span className="text-[10px] text-foreground-muted">{dest.tag}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom-right Play / Pause button (like Fluency's motion visual control) */}
      <button
        type="button"
        onClick={() => setIsPlaying((prev) => !prev)}
        aria-label={isPlaying ? "Pause flow animation" : "Play flow animation"}
        title={isPlaying ? "Pause animation" : "Play animation"}
        className="absolute bottom-4 right-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface-elevated/90 text-foreground shadow-lg backdrop-blur-sm transition-colors hover:border-accent hover:text-accent cursor-pointer"
      >
        {isPlaying ? (
          <Pause className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Play className="h-4 w-4 translate-x-0.5" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
