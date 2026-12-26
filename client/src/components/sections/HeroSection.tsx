"use client";

import React from "react";
import { motion } from "motion/react";
import { ArrowRight, Sparkles } from "lucide-react";
import { PRODUCT_CONFIG } from "@/config/product";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { HeroOpsDiagram } from "@/components/illustrations/HeroOpsDiagram";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-border/70 bg-gradient-to-b from-background-secondary/60 via-background to-background">
      {/* Subtle grid & glow backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full theme-glow opacity-75"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-14 sm:px-6 sm:pb-24 sm:pt-20 lg:px-8 lg:pt-24">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Badge tone="accent" className="mb-6 px-3.5 py-1">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {PRODUCT_CONFIG.stageLabel}
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-[74px] lg:leading-[1.04]"
          >
            {PRODUCT_CONFIG.headline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-foreground-muted sm:text-lg lg:text-xl"
          >
            {PRODUCT_CONFIG.supportingDescription}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4"
          >
            <ButtonLink href="/products/digital-marketing/early-access" size="lg" className="w-full sm:w-auto">
              Request Early Access
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/products/digital-marketing/platform" variant="secondary" size="lg" className="w-full sm:w-auto">
              Explore the Platform
            </ButtonLink>
          </motion.div>

          <p className="mt-5 text-xs text-foreground-muted">
            Built by SVABIT — a software product startup empowering digital marketing agencies.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 sm:mt-16"
        >
          <HeroOpsDiagram />
        </motion.div>
      </div>
    </section>
  );
}
