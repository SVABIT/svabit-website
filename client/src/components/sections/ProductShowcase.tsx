import React from "react";
import { Reveal } from "@/components/animations/Reveal";
import { DashboardPreview } from "@/components/product-preview/DashboardPreview";

export function ProductShowcase() {
  return (
    <section
      id="product-showcase"
      className="border-b border-border/70 bg-background py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">
            Interactive Product Concept
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            One workspace. A clearer view of your agency.
          </h2>
          <p className="mt-4 text-base text-foreground-muted">
            Switch clients, adjust date windows, explore tabs, and approve or dismiss simulated
            recommendations. All figures below are synthetic illustrative data.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-12">
          <DashboardPreview />
        </Reveal>
      </div>
    </section>
  );
}
