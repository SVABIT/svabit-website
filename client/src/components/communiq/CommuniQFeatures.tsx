import React from "react";
import { Reveal } from "@/components/animations/Reveal";

const FEATURES = [
  {
    num: "01",
    title: "AI-Powered Roleplay",
    description:
      "Enter professional scenarios and practise conversations with an AI-driven participant.",
  },
  {
    num: "02",
    title: "Real-Time Voice Interaction",
    description:
      "Communicate through spoken interaction using the integrated voice-processing pipeline.",
  },
  {
    num: "03",
    title: "Multi-Dimensional Assessment",
    description:
      "Understand performance across clarity, fluency, vocabulary range, grammatical correctness and confidence.",
  },
  {
    num: "04",
    title: "Structured Feedback",
    description:
      "Receive feedback designed to highlight communication strengths and improvement areas.",
  },
  {
    num: "05",
    title: "Guided Learning Path",
    description:
      "Follow progressive learning activities designed to support continued practice.",
  },
  {
    num: "06",
    title: "Gamified Progress",
    description:
      "Earn experience points, maintain streaks and explore achievements.",
  },
  {
    num: "07",
    title: "Practice History",
    description: "Review previous attempts and follow the learning journey.",
  },
  {
    num: "08",
    title: "Custom Practice",
    description:
      "Explore custom conversation practice alongside the documented fixed scenario types.",
  },
];

export function CommuniQFeatures() {
  return (
    <section id="features" className="border-b border-border bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              Core Features
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Everything needed for structured speaking practice.
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feat, idx) => (
            <Reveal key={feat.num} delay={idx * 0.04}>
              <div className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6">
                <span className="font-display text-xs font-bold text-accent">
                  {feat.num}
                </span>
                <h3 className="mt-3 font-display text-base font-semibold text-foreground">
                  {feat.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
                  {feat.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
