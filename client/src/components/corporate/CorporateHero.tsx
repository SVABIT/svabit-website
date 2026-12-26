import React from "react";
import { ArrowRight, Boxes, Cpu, Layers, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/animations/Reveal";

export function CorporateHero() {
  return (
    <section className="relative overflow-hidden border-b border-border bg-background">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-6">
            <Reveal>
              <Badge tone="accent">PRODUCT-FOCUSED TECHNOLOGY COMPANY</Badge>
            </Reveal>

            <Reveal delay={0.05}>
              <h1 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                Engineering What&apos;s Next.
              </h1>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="text-xl font-medium text-foreground sm:text-2xl">
                We turn real-world problems into intelligent software solutions.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <p className="max-w-2xl text-base leading-relaxed text-foreground-muted sm:text-lg">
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
                <ButtonLink href="/#founders" variant="secondary" size="lg">
                  Meet Our Team
                </ButtonLink>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.15}>
              <div className="relative rounded-2xl border border-border bg-surface p-6 shadow-2xl">
                <div className="flex items-center justify-between border-b border-border pb-4">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-accent" />
                    <span className="text-xs font-semibold uppercase tracking-wider text-foreground-muted">
                      SVABiT Product Ecosystem
                    </span>
                  </div>
                  <span className="rounded-md border border-border bg-background-secondary px-2 py-0.5 text-[11px] font-medium text-foreground-muted">
                    Multi-Industry
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-3">
                  <div className="rounded-xl border border-border bg-background-secondary p-4 transition-colors hover:border-accent/50">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-accent/30 bg-accent-subtle text-accent">
                          <Layers className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-foreground">
                            01 · Digital Marketing
                          </p>
                          <p className="text-xs text-foreground-muted">
                            Marketing Operations &amp; Automation
                          </p>
                        </div>
                      </div>
                      <span className="rounded-full border border-border px-2.5 py-0.5 text-[11px] text-foreground-muted">
                        In Development
                      </span>
                    </div>
                  </div>

                  <div className="rounded-xl border border-border bg-background-secondary p-4 transition-colors hover:border-accent/50">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-accent/30 bg-accent-subtle text-accent">
                          <Sparkles className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-foreground">
                            02 · CommuniQ
                          </p>
                          <p className="text-xs text-foreground-muted">
                            AI-Assisted Communication Assessment
                          </p>
                        </div>
                      </div>
                      <span className="rounded-full border border-border px-2.5 py-0.5 text-[11px] text-foreground-muted">
                        In Development
                      </span>
                    </div>
                  </div>

                  <div className="rounded-xl border border-dashed border-border bg-background/50 p-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-foreground-muted">
                        <Boxes className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-sm font-medium text-foreground-muted">
                          Future Products
                        </p>
                        <p className="text-xs text-foreground-muted">
                          Scalable architecture built to expand across industries
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-border pt-4 text-xs text-foreground-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <Cpu className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    Core Engineering &amp; AI
                  </span>
                  <span>Founder-Led</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
