import React from "react";
import { PRODUCT_CONFIG } from "@/config/product";
import { Reveal } from "@/components/animations/Reveal";
import { Badge } from "@/components/ui/Badge";

export function EcosystemSection() {
  return (
    <section className="border-b border-border/70 bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              Ecosystem Vision
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Designed for a connected marketing ecosystem.
            </h2>
          </div>
          <Badge tone="neutral" className="shrink-0">
            Planned &amp; explored integrations — not official partnerships
          </Badge>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCT_CONFIG.plannedPlatforms.map((platform, idx) => (
            <Reveal key={platform.id} delay={idx * 0.04}>
              <div className="group flex h-full items-center justify-between gap-4 rounded-xl border border-border bg-surface/60 p-4 transition-colors hover:border-accent/40 hover:bg-surface">
                <div>
                  <h3 className="text-sm font-semibold text-foreground">{platform.name}</h3>
                  <p className="mt-0.5 text-xs text-foreground-muted">{platform.category}</p>
                </div>
                <span className="shrink-0 rounded-md border border-border bg-background-secondary px-2 py-1 text-[11px] font-medium text-foreground-muted">
                  {platform.status}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
