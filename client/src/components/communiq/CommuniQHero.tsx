"use client";

import React from "react";
import { ArrowRight, CheckCircle2, Mic, Sparkles, Volume2 } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";

const WAVEFORM_BARS = [26, 52, 38, 76, 56, 92, 48, 80, 62, 40, 70, 50, 32, 60, 44];

const DIMENSIONS = [
  { label: "Clarity", score: 7.8, pct: "78%" },
  { label: "Fluency", score: 7.4, pct: "74%" },
  { label: "Vocabulary", score: 7.6, pct: "76%" },
  { label: "Grammar", score: 8.1, pct: "81%" },
  { label: "Confidence", score: 7.5, pct: "75%" },
];

export function CommuniQHero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-b border-border/70 bg-gradient-to-b from-background-secondary/60 via-background to-background pt-16 pb-20 sm:pt-20 sm:pb-24">
      {/* Carbon grid & subtle lime glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 h-[460px] w-[720px] -translate-x-1/2 rounded-full theme-glow opacity-75"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Hero Content */}
        <div className="mx-auto max-w-3xl text-center space-y-5">
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 10 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Badge tone="accent">PRODUCT 02 · COMMUNICATION INTELLIGENCE</Badge>
          </motion.div>

          <motion.h1
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-[4rem] lg:leading-[1.05]"
          >
            Make every conversation a step forward.
          </motion.h1>

          <motion.p
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg font-medium text-foreground sm:text-xl"
          >
            Practise real-world communication with an AI-powered conversation partner.
          </motion.p>

          <motion.p
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mx-auto max-w-2xl text-base leading-relaxed text-foreground-muted"
          >
            CommuniQ brings realistic professional roleplay, multi-dimensional feedback
            and guided learning together to help people practise speaking with purpose.
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-wrap items-center justify-center gap-3 pt-2"
          >
            <ButtonLink href="#overview" size="lg">
              Explore the Platform
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="#how-it-works" variant="secondary" size="lg">
              See How It Works
            </ButtonLink>
          </motion.div>
        </div>

        {/* Centered Product Interface Composition */}
        <div className="relative mx-auto mt-14 max-w-5xl">
          {/* Subtle floating labels (desktop) */}
          <div className="pointer-events-none hidden lg:block">
            <span className="absolute -top-4 left-12 z-20 rounded-full border border-border bg-surface/95 px-3 py-1 text-[11px] font-medium text-foreground-muted shadow-lg">
              AI Interviewer
            </span>
            <span className="absolute -top-4 right-16 z-20 rounded-full border border-accent/40 bg-surface/95 px-3 py-1 text-[11px] font-medium text-accent shadow-lg">
              Voice Active
            </span>
          </div>

          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            {/* Left Floating Panel: Practice Session */}
            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0, x: -20 }}
              animate={prefersReducedMotion ? undefined : { opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.25 }}
              className="lg:col-span-3 rounded-2xl border border-border bg-surface/95 p-5 shadow-xl backdrop-blur-md"
            >
              <p className="text-[11px] font-semibold uppercase tracking-wider text-accent">
                Roleplay Session
              </p>
              <h3 className="mt-1 font-display text-base font-semibold text-foreground">
                Job Interview
              </h3>
              <div className="mt-4 space-y-2.5 text-xs text-foreground-muted">
                <div className="flex items-center justify-between">
                  <span>Session Status</span>
                  <span className="text-accent font-medium">Voice Active</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Practice Progress</span>
                  <span className="text-foreground font-medium">Turn 2 of 5</span>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2 border-t border-border pt-3 text-[11px] text-foreground-muted">
                <CheckCircle2 className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <span>Real-time Feedback</span>
              </div>
            </motion.div>

            {/* Central Interface Mockup */}
            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.97, y: 16 }}
              animate={prefersReducedMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-6 rounded-2xl border border-accent/30 bg-surface p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-border pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-accent/30 bg-accent-subtle text-accent">
                    <Mic className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-foreground">
                      CommuniQ Practice Studio
                    </p>
                    <p className="text-[11px] text-foreground-muted">
                      Spoken Communication Session
                    </p>
                  </div>
                </div>
                <span className="rounded-full border border-accent/40 bg-accent-subtle px-2.5 py-0.5 text-[11px] font-medium text-accent">
                  Recording
                </span>
              </div>

              <div className="mt-4 space-y-3">
                <div className="rounded-xl border border-border bg-background-secondary p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-foreground-muted">
                    AI Interviewer
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-foreground">
                    &ldquo;Tell me about a time you had to explain a complex technical
                    decision to a non-technical stakeholder.&rdquo;
                  </p>
                </div>

                <div className="rounded-xl border border-accent/30 bg-accent-subtle/30 p-4">
                  <div className="flex items-center justify-between">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-accent">
                      Your Spoken Response
                    </p>
                    <Volume2 className="h-4 w-4 text-accent" aria-hidden="true" />
                  </div>
                  <div
                    className="mt-3 flex h-12 items-center justify-center gap-1.5"
                    aria-hidden="true"
                  >
                    {WAVEFORM_BARS.map((height, idx) => (
                      <motion.span
                        key={idx}
                        animate={
                          prefersReducedMotion
                            ? undefined
                            : { scaleY: [0.65, 1, 0.65] }
                        }
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: idx * 0.08,
                          ease: "easeInOut",
                        }}
                        className="w-1.5 rounded-full bg-accent/85"
                        style={{ height: `${height}%` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Floating Panel: Five-Dimensional Assessment */}
            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0, x: 20 }}
              animate={prefersReducedMotion ? undefined : { opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.25 }}
              className="lg:col-span-3 rounded-2xl border border-border bg-surface/95 p-5 shadow-xl backdrop-blur-md"
            >
              <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-accent">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Assessment</span>
              </div>
              <div className="mt-3 space-y-2.5">
                {DIMENSIONS.map((dim) => (
                  <div key={dim.label}>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-foreground-muted">{dim.label}</span>
                      <span className="font-display font-semibold text-foreground">
                        {dim.score}
                      </span>
                    </div>
                    <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-background-secondary">
                      <div
                        className="h-full rounded-full bg-accent"
                        style={{ width: dim.pct }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <p className="mt-4 text-center text-[11px] text-foreground-muted">
            Illustrative interface — not actual user performance data.
          </p>
        </div>
      </div>
    </section>
  );
}
