import type { Metadata } from "next";
import React from "react";
import { ArrowRight, CheckCircle2, MessageSquare, Mic, Sparkles, Volume2 } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/animations/Reveal";

export const metadata: Metadata = {
  title: "CommuniQ — AI-Assisted Communication Practice & Assessment",
  description:
    "CommuniQ is an AI-assisted communication practice and assessment project by SVABiT designed to help users improve speaking and communication abilities through structured analysis and personalized feedback.",
};

const FOCUS_AREAS = [
  {
    title: "Speech and Language Assessment",
    description:
      "Structured evaluation of spoken communication to help learners understand strengths and areas for growth.",
    icon: Mic,
  },
  {
    title: "Pronunciation and Fluency Feedback",
    description:
      "Targeted feedback focused on clarity, pacing, and natural speech delivery during practice sessions.",
    icon: Volume2,
  },
  {
    title: "Communication Performance Analysis",
    description:
      "Organized summaries of communication patterns to support consistent, measurable practice over time.",
    icon: Sparkles,
  },
  {
    title: "Personalized Improvement Suggestions",
    description:
      "Actionable guidance tailored to help users build confidence and refine how they express ideas.",
    icon: MessageSquare,
  },
];

export default function CommuniQPage() {
  return (
    <>
      <PageHeader
        badge="Product 02 · AI & Communication Technology"
        title="CommuniQ"
        description="Smarter Communication Through Intelligent Assessment."
      />

      <section className="border-b border-border bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-5">
              <Reveal>
                <Badge tone="accent">Project / In Development</Badge>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  Structured Practice for Clearer Communication.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="text-base leading-relaxed text-foreground-muted">
                  CommuniQ is an AI-assisted communication practice and assessment project
                  designed to help users improve their speaking and communication abilities
                  through structured analysis and personalized feedback.
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <ButtonLink href="/contact" size="lg">
                    Share Feedback or Collaborate
                    <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                  </ButtonLink>
                  <ButtonLink href="/products" variant="secondary" size="lg">
                    Back to All Products
                  </ButtonLink>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={0.1}>
                <div className="rounded-2xl border border-border bg-surface p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                    Project Scope
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-foreground">
                    Grounded in Practical Communication Needs
                  </h3>
                  <ul className="mt-5 space-y-3">
                    {[
                      "Designed for structured speaking practice",
                      "Focused on clarity, fluency, and delivery",
                      "Built under SVABiT's product engineering standards",
                      "Currently in active development",
                    ].map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-foreground-muted"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-background-secondary py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                Focus Areas
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Key Areas of Exploration
              </h2>
              <p className="text-base text-foreground-muted">
                As CommuniQ progresses through development, our engineering focus centers on
                four core capabilities.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {FOCUS_AREAS.map((area, idx) => {
              const Icon = area.icon;
              return (
                <Reveal key={area.title} delay={idx * 0.05}>
                  <div className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-accent/30 bg-accent-subtle text-accent">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-display text-lg font-semibold text-foreground">
                      {area.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
                      {area.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
