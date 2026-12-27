import React from "react";
import { ArrowRight, Mic, Sparkles, Volume2 } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/animations/Reveal";

const WAVEFORM_BARS = [24, 48, 36, 68, 52, 84, 44, 72, 60, 38, 64, 46, 30, 56, 40];

export function CommuniQHero() {
  return (
    <section className="border-b border-border bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-6">
            <Reveal>
              <Badge tone="accent">PRODUCT 02 · COMMUNICATION INTELLIGENCE</Badge>
            </Reveal>

            <Reveal delay={0.05}>
              <h1 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                Make every conversation a step forward.
              </h1>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="text-xl font-medium text-foreground">
                Practise real-world communication with an AI-powered conversation partner.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <p className="text-base leading-relaxed text-foreground-muted">
                CommuniQ brings realistic professional roleplay, multi-dimensional feedback
                and guided learning together to help people practise speaking with purpose.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <ButtonLink href="#overview" size="lg">
                  Explore the Platform
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </ButtonLink>
                <ButtonLink href="#how-it-works" variant="secondary" size="lg">
                  See How It Works
                </ButtonLink>
              </div>
            </Reveal>

            <Reveal delay={0.25}>
              <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-foreground-muted">
                <span>AI-Powered Roleplay</span>
                <span aria-hidden="true">·</span>
                <span>Multi-Dimensional Assessment</span>
                <span aria-hidden="true">·</span>
                <span>Guided Learning</span>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={0.15}>
              <div className="rounded-2xl border border-border bg-surface p-6 shadow-2xl">
                <div className="flex items-center justify-between border-b border-border pb-4">
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-md border border-accent/30 bg-accent-subtle text-accent">
                      <Mic className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-semibold text-foreground">
                      Roleplay Session · Job Interview
                    </span>
                  </div>
                  <span className="rounded-full border border-border bg-background-secondary px-2.5 py-0.5 text-[11px] text-accent">
                    Voice Active
                  </span>
                </div>

                <div className="mt-4 space-y-3">
                  <div className="rounded-xl border border-border bg-background-secondary p-3.5">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-foreground-muted">
                      AI Interviewer
                    </p>
                    <p className="mt-1 text-sm text-foreground">
                      &ldquo;Tell me about a time you had to explain a complex technical
                      decision to a non-technical stakeholder.&rdquo;
                    </p>
                  </div>

                  <div className="rounded-xl border border-accent/30 bg-accent-subtle/40 p-3.5">
                    <div className="flex items-center justify-between">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-accent">
                        Spoken Response · Voice Pipeline
                      </p>
                      <Volume2 className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    </div>
                    <div
                      className="mt-3 flex h-10 items-center justify-center gap-1.5"
                      aria-hidden="true"
                    >
                      {WAVEFORM_BARS.map((height, idx) => (
                        <span
                          key={idx}
                          className="w-1.5 rounded-full bg-accent/80"
                          style={{ height: `${height}%` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-4 rounded-xl border border-border bg-background-secondary p-4">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground">
                      <Sparkles className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                      Five-Dimensional Evaluation
                    </span>
                    <span className="text-[11px] text-foreground-muted">
                      Sample rubric
                    </span>
                  </div>
                  <div className="mt-3 grid grid-cols-5 gap-2 text-center">
                    {[
                      { label: "Clarity", score: "7.8" },
                      { label: "Fluency", score: "7.4" },
                      { label: "Vocab", score: "7.6" },
                      { label: "Grammar", score: "8.1" },
                      { label: "Confid.", score: "7.5" },
                    ].map((dim) => (
                      <div
                        key={dim.label}
                        className="rounded-lg border border-border bg-surface p-2"
                      >
                        <p className="font-display text-sm font-bold text-accent">
                          {dim.score}
                        </p>
                        <p className="mt-0.5 text-[10px] text-foreground-muted">
                          {dim.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <p className="mt-3 text-center text-[11px] text-foreground-muted">
                  Illustrative interface — not actual user performance data.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
