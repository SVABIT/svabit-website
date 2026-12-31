"use client";

import React from "react";
import { ArrowRight, CheckCircle2, Mic, TrendingUp, Workflow } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { PRODUCTS_CATALOG } from "@/config/products";
import { Reveal } from "@/components/animations/Reveal";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";

const DM_BARS = [42, 60, 52, 78, 68, 92, 84];
const CQ_WAVE = [28, 64, 42, 86, 54, 94, 48, 74, 38, 62];

export function ProductsShowcaseSection() {
  const prefersReducedMotion = useReducedMotion();
  const [dm, cq] = PRODUCTS_CATALOG;

  return (
    <section id="products" className="border-b border-border bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              Our Products
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Products That Solve Real Problems.
            </h2>
            <p className="text-base text-foreground-muted">
              Every product we build starts with a problem worth solving.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 space-y-16">
          {/* Product 01 — Digital Marketing */}
          <Reveal>
            <div className="grid grid-cols-1 items-center gap-10 rounded-3xl border border-border bg-surface p-7 sm:p-10 lg:grid-cols-12">
              <div className="lg:col-span-6 space-y-5">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                    Product {dm.number} · {dm.category}
                  </span>
                  <Badge tone="neutral">{dm.status}</Badge>
                </div>
                <h3 className="font-display text-3xl font-bold text-foreground">
                  {dm.name}
                </h3>
                <p className="text-base font-medium text-foreground">{dm.subtitle}</p>
                <p className="text-sm leading-relaxed text-foreground-muted">
                  {dm.description}
                </p>
                <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {dm.capabilities.map((cap) => (
                    <li
                      key={cap}
                      className="flex items-center gap-2 text-xs text-foreground-muted"
                    >
                      <CheckCircle2
                        className="h-3.5 w-3.5 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-2">
                  <ButtonLink href={dm.href} size="lg">
                    Explore Digital Marketing
                    <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                  </ButtonLink>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-2xl border border-border bg-background-secondary p-6">
                  <div className="flex items-center justify-between border-b border-border pb-3">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold text-foreground">
                      <TrendingUp className="h-4 w-4 text-accent" aria-hidden="true" />
                      Campaign &amp; Operations Preview
                    </span>
                    <span className="text-[11px] text-foreground-muted">
                      Illustrative
                    </span>
                  </div>
                  <div
                    className="mt-5 flex h-36 items-end gap-2.5 rounded-xl border border-border bg-surface px-4 py-4"
                    aria-hidden="true"
                  >
                    {DM_BARS.map((h, i) => (
                      <motion.span
                        key={i}
                        initial={prefersReducedMotion ? undefined : { scaleY: 0.3 }}
                        whileInView={prefersReducedMotion ? undefined : { scaleY: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: i * 0.05 }}
                        style={{ height: `${h}%`, originY: 1 }}
                        className="flex-1 rounded-t-md bg-accent/80"
                      />
                    ))}
                  </div>
                  <div className="mt-4 flex items-center justify-between text-xs text-foreground-muted">
                    <span className="inline-flex items-center gap-1.5">
                      <Workflow className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                      Connect → Automate → Report
                    </span>
                    <span>Multi-Client Workspace</span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Product 02 — CommuniQ */}
          <Reveal>
            <div className="grid grid-cols-1 items-center gap-10 rounded-3xl border border-border bg-surface p-7 sm:p-10 lg:grid-cols-12">
              <div className="lg:col-span-6 lg:order-2 space-y-5">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                    Product {cq.number} · {cq.category}
                  </span>
                  <Badge tone="neutral">{cq.status}</Badge>
                </div>
                <h3 className="font-display text-3xl font-bold text-foreground">
                  {cq.name}
                </h3>
                <p className="text-base font-medium text-foreground">{cq.subtitle}</p>
                <p className="text-sm leading-relaxed text-foreground-muted">
                  {cq.description}
                </p>
                <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {cq.capabilities.map((cap) => (
                    <li
                      key={cap}
                      className="flex items-center gap-2 text-xs text-foreground-muted"
                    >
                      <CheckCircle2
                        className="h-3.5 w-3.5 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-2">
                  <ButtonLink href={cq.href} size="lg">
                    Explore CommuniQ
                    <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                  </ButtonLink>
                </div>
              </div>

              <div className="lg:col-span-6 lg:order-1">
                <div className="rounded-2xl border border-border bg-background-secondary p-6">
                  <div className="flex items-center justify-between border-b border-border pb-3">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold text-foreground">
                      <Mic className="h-4 w-4 text-accent" aria-hidden="true" />
                      Voice &amp; Assessment Preview
                    </span>
                    <span className="text-[11px] text-foreground-muted">
                      Illustrative
                    </span>
                  </div>
                  <div
                    className="mt-5 flex h-36 items-center justify-center gap-2 rounded-xl border border-border bg-surface px-4"
                    aria-hidden="true"
                  >
                    {CQ_WAVE.map((h, i) => (
                      <motion.span
                        key={i}
                        animate={
                          prefersReducedMotion
                            ? undefined
                            : { scaleY: [0.7, 1, 0.7] }
                        }
                        transition={{
                          duration: 2.2,
                          repeat: Infinity,
                          delay: i * 0.12,
                          ease: "easeInOut",
                        }}
                        style={{ height: `${h}%` }}
                        className="w-2 rounded-full bg-accent/85"
                      />
                    ))}
                  </div>
                  <div className="mt-4 flex items-center justify-between text-xs text-foreground-muted">
                    <span>Clarity · Fluency · Vocab · Grammar · Confidence</span>
                    <span>5D Rubric</span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
