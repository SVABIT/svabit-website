import React from "react";
import { BarChart3, CheckSquare, MessageCircle, Mic, Repeat, Volume2 } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";

const STEPS = [
  {
    step: "01",
    title: "Choose a Scenario",
    description: "Select a professional communication activity.",
    icon: CheckSquare,
  },
  {
    step: "02",
    title: "Start Speaking",
    description: "Enter a voice-based conversation with the AI participant.",
    icon: Mic,
  },
  {
    step: "03",
    title: "Interact Naturally",
    description: "Respond to questions and continue the conversation as the scenario develops.",
    icon: MessageCircle,
  },
  {
    step: "04",
    title: "AI Processes Your Response",
    description: "Speech is processed and transcribed through the voice pipeline.",
    icon: Volume2,
  },
  {
    step: "05",
    title: "Review Your Feedback",
    description: "Understand communication performance across multiple dimensions.",
    icon: BarChart3,
  },
  {
    step: "06",
    title: "Continue Practising",
    description: "Use feedback and learning progression to guide the next session.",
    icon: Repeat,
  },
];

export function CommuniQHowItWorks() {
  return (
    <section
      id="how-it-works"
      className="border-b border-border bg-background-secondary py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              How It Works
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              A complete practice-to-feedback experience.
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.step} delay={idx * 0.05}>
                <div className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-sm font-bold text-accent">
                      {item.step}
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-background-secondary text-accent">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-foreground">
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
