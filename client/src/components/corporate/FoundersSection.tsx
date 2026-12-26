import React from "react";
import { ArrowRight } from "lucide-react";
import { FOUNDERS } from "@/config/founders";
import { Reveal } from "@/components/animations/Reveal";
import { ButtonLink } from "@/components/ui/Button";

export function FoundersSection() {
  return (
    <section
      id="founders"
      className="border-b border-border bg-background-secondary py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                Our Team
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Meet the People Behind SVABiT.
              </h2>
              <p className="text-base text-foreground-muted">
                SVABiT is built by a team of four co-founders who share a vision of
                creating useful technology products through engineering, innovation and
                collaboration.
              </p>
            </div>
            <ButtonLink href="/about" variant="secondary" className="shrink-0">
              Get to Know Us
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FOUNDERS.map((founder, idx) => (
            <Reveal key={founder.id} delay={idx * 0.05}>
              <div className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-accent/30 bg-accent-subtle font-display text-base font-bold text-accent">
                  {founder.initials}
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-foreground">
                  {founder.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-accent">Co-Founder</p>
                <p className="mt-3 text-sm leading-relaxed text-foreground-muted">
                  {founder.bio}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
