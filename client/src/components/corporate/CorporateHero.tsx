import React from "react";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/animations/Reveal";
import { BrandArchitectureVisual } from "@/components/corporate/BrandArchitectureVisual";

export function CorporateHero() {
  return (
    <section className="relative overflow-hidden border-b border-border/70 bg-gradient-to-b from-background-secondary/60 via-background to-background">
      {/* Subtle grid & glow backdrop matching Digital Marketing hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full theme-glow opacity-75"
      />

      <div className="relative mx-auto flex min-h-[78vh] max-w-7xl flex-col justify-center px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-6">
            <Reveal>
              <Badge tone="accent">PRODUCT-FOCUSED TECHNOLOGY COMPANY</Badge>
            </Reveal>

            <Reveal delay={0.05}>
              <h1 className="font-display text-5xl font-bold tracking-tight text-foreground sm:text-7xl lg:text-[5.25rem] lg:leading-[0.96]">
                Engineering
                <br />
                What&apos;s Next.
              </h1>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="max-w-xl text-xl font-medium text-foreground sm:text-2xl">
                We turn real-world problems into intelligent software solutions.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <p className="max-w-xl text-base leading-relaxed text-foreground-muted sm:text-lg">
                At SVABiT, we build innovative software products that simplify complex
                workflows, empower businesses and create meaningful digital experiences.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <ButtonLink href="/products" size="lg">
                  Explore Our Products
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </ButtonLink>
                <ButtonLink href="/about#founders" variant="secondary" size="lg">
                  Meet Our Team
                </ButtonLink>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5 flex items-center justify-center">
            <BrandArchitectureVisual />
          </div>
        </div>

        <Reveal delay={0.25}>
          <div className="mt-12 border-t border-border/60 pt-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground-muted">
              PRODUCT-DRIVEN ENGINEERING · AI &amp; AUTOMATION · MULTI-INDUSTRY INNOVATION
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
