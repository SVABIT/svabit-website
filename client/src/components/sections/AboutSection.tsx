import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FOUNDERS } from "@/config/founders";
import { Reveal } from "@/components/animations/Reveal";

export function AboutSection() {
  return (
    <section className="border-b border-border/70 bg-background py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              About SVABIT
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Engineering technology for real-world problems.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-foreground-muted">
              At SVABIT, we believe technology should simplify complexity and empower people to do
              their best work. We are a founder-led parent technology company building proprietary
              software products—starting with the operational workflows of digital marketing
              agencies.
            </p>
            <Link
              href="/about"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
            >
              Meet our founding team &amp; philosophy
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-3">
              {FOUNDERS.map((founder) => (
                <div
                  key={founder.id}
                  className="rounded-xl border border-border bg-surface p-4"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-subtle text-xs font-bold text-accent">
                    {founder.initials}
                  </div>
                  <div className="mt-3 text-sm font-semibold text-foreground">{founder.name}</div>
                  <div className="mt-0.5 text-[11px] text-foreground-muted">Co-Founder</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
