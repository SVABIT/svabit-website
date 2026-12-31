"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, BarChart3, CheckCircle2, Layers, Workflow } from "lucide-react";
import { PRODUCT_CONFIG } from "@/config/product";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";

const ANALYTICS_BARS = [42, 60, 52, 78, 68, 92, 84, 72, 88];

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-b border-border/70 bg-gradient-to-b from-background-secondary/60 via-background to-background pt-16 pb-20 sm:pt-20 sm:pb-24">
      {/* Subtle grid & glow backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 h-[460px] w-[720px] -translate-x-1/2 rounded-full theme-glow opacity-75"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Hero Content */}
        <div className="mx-auto max-w-3xl text-center space-y-5">
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 10 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Badge tone="accent">PRODUCT 01 · MARKETING TECHNOLOGY</Badge>
          </motion.div>

          <motion.h1
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-[4rem] lg:leading-[1.05]"
          >
            {PRODUCT_CONFIG.headline}
          </motion.h1>

          <motion.p
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg font-medium text-foreground sm:text-xl"
          >
            Your agency. One intelligent workspace.
          </motion.p>

          <motion.p
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mx-auto max-w-2xl text-base leading-relaxed text-foreground-muted"
          >
            {PRODUCT_CONFIG.supportingDescription}
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-wrap items-center justify-center gap-3 pt-2"
          >
            <ButtonLink href="/products/digital-marketing/early-access" size="lg">
              Request Early Access
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink
              href="/products/digital-marketing/platform"
              variant="secondary"
              size="lg"
            >
              Explore Platform
            </ButtonLink>
          </motion.div>
        </div>

        {/* Centered Product Interface Composition */}
        <div className="relative mx-auto mt-14 max-w-5xl">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            {/* Left Floating Panel: Multi-Client Workspace */}
            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0, x: -20 }}
              animate={prefersReducedMotion ? undefined : { opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.25 }}
              className="lg:col-span-3 rounded-2xl border border-border bg-surface/95 p-5 shadow-xl backdrop-blur-md"
            >
              <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-accent">
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Multi-Client Ops</span>
              </div>
              <h3 className="mt-1.5 font-display text-base font-semibold text-foreground">
                Agency Workspace
              </h3>
              <div className="mt-4 space-y-2.5 text-xs text-foreground-muted">
                <div className="flex items-center justify-between">
                  <span>Campaign Monitoring</span>
                  <span className="text-accent font-medium">Active</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Pacing Alerts</span>
                  <span className="text-foreground font-medium">Automated</span>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2 border-t border-border pt-3 text-[11px] text-foreground-muted">
                <CheckCircle2 className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <span>Unified Reporting</span>
              </div>
            </motion.div>

            {/* Central Interface Mockup */}
            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.97, y: 16 }}
              animate={prefersReducedMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-6 rounded-2xl border border-accent/30 bg-surface p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-border pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-accent/30 bg-accent-subtle text-accent">
                    <BarChart3 className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-foreground">
                      Marketing Operations Hub
                    </p>
                    <p className="text-[11px] text-foreground-muted">
                      Cross-Channel Analytics &amp; Automation
                    </p>
                  </div>
                </div>
                <span className="rounded-full border border-accent/40 bg-accent-subtle px-2.5 py-0.5 text-[11px] font-medium text-accent">
                  Live Concept
                </span>
              </div>

              <div
                className="mt-5 flex h-32 items-end gap-2 rounded-xl border border-border bg-background-secondary px-4 py-4"
                aria-hidden="true"
              >
                {ANALYTICS_BARS.map((height, idx) => (
                  <motion.span
                    key={idx}
                    initial={prefersReducedMotion ? undefined : { scaleY: 0.3 }}
                    animate={prefersReducedMotion ? undefined : { scaleY: 1 }}
                    transition={{ duration: 0.5, delay: 0.25 + idx * 0.04 }}
                    style={{ height: `${height}%`, originY: 1 }}
                    className="flex-1 rounded-t-md bg-accent/80"
                  />
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between text-xs text-foreground-muted">
                <span>Connect → Understand → Plan → Report</span>
                <span className="text-accent font-medium">Human-in-the-Loop</span>
              </div>
            </motion.div>

            {/* Right Floating Panel: Automation & Approvals */}
            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0, x: 20 }}
              animate={prefersReducedMotion ? undefined : { opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.25 }}
              className="lg:col-span-3 rounded-2xl border border-border bg-surface/95 p-5 shadow-xl backdrop-blur-md"
            >
              <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-accent">
                <Workflow className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Workflow Engine</span>
              </div>
              <div className="mt-3 space-y-2.5 text-xs text-foreground-muted">
                <div className="rounded-lg border border-border bg-background-secondary p-2.5">
                  <p className="font-medium text-foreground">AI Recommendations</p>
                  <p className="mt-0.5 text-[11px]">Queued for human approval</p>
                </div>
                <div className="rounded-lg border border-border bg-background-secondary p-2.5">
                  <p className="font-medium text-foreground">Client Reporting</p>
                  <p className="mt-0.5 text-[11px]">Automated summary drafts</p>
                </div>
              </div>
            </motion.div>
          </div>

          <p className="mt-4 text-center text-[11px] text-foreground-muted">
            {PRODUCT_CONFIG.demoDisclaimer}
          </p>
        </div>
      </div>
    </section>
  );
}
