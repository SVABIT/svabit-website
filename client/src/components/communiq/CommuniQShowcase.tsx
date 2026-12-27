import React from "react";
import { Smartphone } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";

const SCREENS = [
  { title: "Home Dashboard", note: "Daily practice overview and active scenarios" },
  { title: "AI Roleplay Screen", note: "Context-aware conversation partner" },
  { title: "Voice Interaction", note: "Real-time microphone input & waveform" },
  { title: "Evaluation Report", note: "Five-dimensional scoring & feedback" },
  { title: "Learning Roadmap", note: "Guided progression across levels" },
  { title: "XP & Streaks", note: "Consistent practice tracking" },
];

export function CommuniQShowcase() {
  return (
    <section className="border-b border-border bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              Interface Showcase
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Designed around the practice experience.
            </h2>
            <p className="text-base text-foreground-muted">
              Illustrative mobile interface placeholders representing the core CommuniQ
              screens. Real application screenshots can be dropped in as they are
              finalized.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SCREENS.map((screen, idx) => (
            <Reveal key={screen.title} delay={idx * 0.04}>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-dashed border-border bg-surface p-6">
                <div className="flex items-center justify-between">
                  <span className="font-display text-base font-semibold text-foreground">
                    {screen.title}
                  </span>
                  <Smartphone
                    className="h-4 w-4 text-accent"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-3 text-sm text-foreground-muted">{screen.note}</p>
                <p className="mt-6 text-[11px] uppercase tracking-wider text-foreground-muted">
                  Illustrative placeholder
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
