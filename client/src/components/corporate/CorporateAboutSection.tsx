import React from "react";
import { Check } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";

const PHILOSOPHY_ITEMS = [
  "Understand the problem before building.",
  "Focus on real customer needs.",
  "Build useful and reliable software.",
  "Apply AI where it creates meaningful value.",
  "Prioritize user experience.",
  "Continuously improve.",
];

export function CorporateAboutSection() {
  return (
    <section className="border-b border-border bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              About SVABiT
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Building Technology With Purpose.
            </h2>
            <p className="text-base leading-relaxed text-foreground-muted">
              SVABiT is a founder-led software company focused on developing proprietary
              technology products. We believe technology should make complex work simpler,
              create meaningful value and help businesses move forward.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Reveal delay={0.05}>
            <div className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6">
              <h3 className="font-display text-lg font-semibold text-foreground">
                Vision
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-foreground-muted">
                Build intelligent, scalable and reliable technology products that simplify
                complex processes across industries.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6">
              <h3 className="font-display text-lg font-semibold text-foreground">
                Mission
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-foreground-muted">
                Solve meaningful problems through thoughtful engineering, intelligent
                automation and accessible software.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6">
              <h3 className="font-display text-lg font-semibold text-foreground">
                Our Philosophy
              </h3>
              <ul className="mt-3 space-y-2">
                {PHILOSOPHY_ITEMS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-foreground-muted"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
