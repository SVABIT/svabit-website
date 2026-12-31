import React from "react";
import { ArrowRight, BarChart3, Brain, Mic, RefreshCw } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { Badge } from "@/components/ui/Badge";

const LOOP_STEPS = [
  { label: "PRACTICE", detail: "Realistic scenarios", icon: Mic },
  { label: "EVALUATE", detail: "5-dimension scoring", icon: BarChart3 },
  { label: "LEARN", detail: "Longitudinal history", icon: Brain },
  { label: "ADAPT", detail: "Evolving thresholds", icon: RefreshCw },
];

export function CommuniQPatentSection() {
  return (
    <section className="border-b border-border bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              RESEARCH &amp; INNOVATION
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Beyond speaking practice. Built around adaptive intelligence.
            </h2>
            <p className="text-base leading-relaxed text-foreground-muted">
              CommuniQ combines realistic AI-powered roleplay, multi-dimensional
              communication assessment and personalised learning into one intelligent
              system. Its published Indian patent application describes an adaptive
              evaluation approach that uses a learner&apos;s performance over time to
              refine assessment, practice difficulty and feedback priorities.
            </p>
          </div>
        </Reveal>

        {/* Three Compact Content Blocks */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Reveal delay={0.05}>
            <div className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-foreground-muted">
                01 · Realistic AI Roleplay
              </span>
              <h3 className="mt-2 font-display text-lg font-semibold text-foreground">
                Practice real-world conversations.
              </h3>
              <ul className="mt-4 space-y-1.5 text-sm text-foreground-muted">
                <li>• Job interviews</li>
                <li>• Group discussions</li>
                <li>• Client presentations</li>
                <li>• Performance appraisals</li>
                <li>• Professional conversations</li>
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-foreground-muted">
                02 · Multi-Dimensional Assessment
              </span>
              <h3 className="mt-2 font-display text-lg font-semibold text-foreground">
                Understand more than just your score.
              </h3>
              <p className="mt-3 text-sm text-foreground-muted">
                Evaluates spoken responses across five independent dimensions—Clarity,
                Fluency, Vocabulary Range, Grammatical Correctness, and Confidence—while
                identifying filler words and speaking-related weaknesses.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="flex h-full flex-col rounded-2xl border border-accent/40 bg-surface p-6">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-accent">
                  03 · Adaptive Learning Intelligence
                </span>
                <Badge tone="accent">Core Innovation</Badge>
              </div>
              <h3 className="mt-2 font-display text-lg font-semibold text-foreground">
                An evaluation system that evolves with you.
              </h3>
              <p className="mt-3 text-sm text-foreground-muted">
                Maintains a longitudinal understanding of user performance to adapt
                evaluation thresholds, dimensional scoring weights, scenario difficulty,
                feedback prioritisation, and learning progression.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Intelligent Learning Loop */}
        <Reveal delay={0.15}>
          <div className="mt-8 rounded-2xl border border-border bg-surface p-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {LOOP_STEPS.map((step, idx) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.label}
                    className="relative flex items-center gap-3 rounded-xl border border-border bg-background-secondary p-4"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-accent/30 bg-accent-subtle text-accent">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-display text-xs font-bold tracking-wider text-accent">
                        {step.label}
                      </p>
                      <p className="text-xs text-foreground-muted">{step.detail}</p>
                    </div>
                    {idx < LOOP_STEPS.length - 1 && (
                      <ArrowRight
                        className="hidden lg:block absolute -right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-accent/60"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                );
              })}
            </div>

            <p className="mt-4 text-xs text-foreground-muted">
              <span className="font-semibold text-foreground">
                Described Engagement Mechanisms:
              </span>{" "}
              The patent specification also describes progressive competency levels,
              experience points (XP), daily streaks, achievement badges, leaderboards, and
              periodic speaking contests.
            </p>
          </div>
        </Reveal>

        {/* Patent Publication Details Strip */}
        <Reveal delay={0.2}>
          <div className="mt-8 rounded-2xl border border-border bg-background-secondary p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
              <Badge tone="neutral">PUBLISHED INDIAN PATENT APPLICATION</Badge>
              <span className="text-xs text-foreground-muted">
                Publication Date: <strong className="text-foreground">17 July 2026</strong>
              </span>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-foreground-muted">
                  Title
                </p>
                <p className="mt-1 text-sm font-medium text-foreground">
                  A Method for AI-Assisted Roleplay-Based Communication Assessment with
                  Real-Time Feedback
                </p>
              </div>
              <div className="lg:col-span-2">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-foreground-muted">
                  Application No.
                </p>
                <p className="mt-1 font-mono text-sm text-accent">202621065121</p>
              </div>
              <div className="lg:col-span-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-foreground-muted">
                  Publication No.
                </p>
                <p className="mt-1 font-mono text-sm text-accent">IN202621065121 A1</p>
              </div>
            </div>

            <p className="mt-4 border-t border-border pt-3 text-xs text-foreground-muted">
              <span className="font-semibold text-foreground">
                Applicants / Inventors:
              </span>{" "}
              Mrs Nusrat Ansari, Dr. Maniroja M, Mrs Priyanka Kevin Nagda, Mr. Aditya
              Agrahari, Mr. Vedant Gawali, Mr. Bhumik Gianani, Mr. Sukhbir Singh Goklani
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
