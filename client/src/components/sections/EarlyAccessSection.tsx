import React from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { ButtonLink } from "@/components/ui/Button";

const DISCOVERY_POINTS = [
  "Discuss existing campaign and reporting bottlenecks",
  "Share multi-client workflow requirements",
  "Provide feedback on proposed capabilities",
  "Express interest in potential early access",
];

export function EarlyAccessSection() {
  return (
    <section className="border-b border-border/70 bg-background-secondary/40 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-2xl border border-accent/30 bg-surface p-7 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                  Product Discovery
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  Help shape the future of agency operations.
                </h2>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-foreground-muted">
                  SVABIT is actively developing its first marketing automation product and speaking
                  with digital marketing professionals to validate what truly matters before
                  finalizing our MVP.
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <ButtonLink href="/products/digital-marketing/early-access" size="lg">
                    Request Early Access
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </ButtonLink>
                  <ButtonLink href="/contact" variant="secondary" size="lg">
                    Talk to Our Team
                  </ButtonLink>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-xl border border-border bg-background/70 p-6">
                <h3 className="text-sm font-semibold text-foreground">
                  Why join our discovery conversations
                </h3>
                <ul className="mt-4 space-y-3">
                  {DISCOVERY_POINTS.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-foreground-muted">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
