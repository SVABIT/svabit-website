"use client";

import React from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { PRODUCT_CONFIG } from "@/config/product";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { HeroOpsDiagram } from "@/components/illustrations/HeroOpsDiagram";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-border/70 bg-gradient-to-b from-background-secondary/60 via-background to-background py-16 sm:py-24">
      {/* Subtle grid & glow backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full theme-glow opacity-75"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <Badge tone="accent">PRODUCT 01 · MARKETING TECHNOLOGY</Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
            >
              {PRODUCT_CONFIG.headline}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-xl font-medium text-foreground"
            >
              Your agency. One intelligent workspace.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="text-base leading-relaxed text-foreground-muted"
            >
              {PRODUCT_CONFIG.supportingDescription}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-wrap items-center gap-3 pt-2"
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

            <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-foreground-muted">
              <span>Marketing Analytics</span>
              <span aria-hidden="true">·</span>
              <span>Workflow Automation</span>
              <span aria-hidden="true">·</span>
              <span>Multi-Client Ops</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-border bg-surface p-5 shadow-2xl">
              <HeroOpsDiagram />
              <p className="mt-3 text-center text-[11px] text-foreground-muted">
                {PRODUCT_CONFIG.demoDisclaimer}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
