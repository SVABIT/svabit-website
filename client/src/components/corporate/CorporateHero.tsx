"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ButtonLink } from "@/components/ui/Button";

export function CorporateHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const textY = useTransform(scrollYProgress, [0, 1], [0, 36]);
  const visualY = useTransform(scrollYProgress, [0, 1], [0, -28]);

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setMouseOffset({ x: nx * 16, y: ny * 12 });
  }

  function handleMouseLeave() {
    setMouseOffset({ x: 0, y: 0 });
  }

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden border-b border-border/70 bg-gradient-to-b from-background-secondary/60 via-background to-background"
    >
      {/* Subtle grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-40"
      />

      <div className="relative mx-auto flex min-h-[82vh] max-w-7xl items-center px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Left: Oversized Typography & CTAs */}
          <motion.div
            style={prefersReducedMotion ? undefined : { y: textY }}
            className="lg:col-span-6 space-y-6"
          >
            <motion.h1
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
              animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-[4.35rem] lg:leading-[1.03]"
            >
              Building Technology.
              <br />
              <span className="text-accent">Solving Real Problems.</span>
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14 }}
              animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="max-w-xl text-base leading-relaxed text-foreground-muted sm:text-lg"
            >
              We build intelligent software products that simplify complexity, automate
              workflows and solve real-world challenges for businesses and individuals.
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14 }}
              animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18 }}
              className="flex flex-wrap items-center gap-3 pt-2"
            >
              <ButtonLink href="/products" size="lg">
                Explore Our Products
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/#contact" variant="secondary" size="lg">
                Get in Touch
              </ButtonLink>
            </motion.div>
          </motion.div>

          {/* Right: Prominent Transparent 3D Illustration */}
          <motion.div
            style={prefersReducedMotion ? undefined : { y: visualY }}
            className="relative flex items-center justify-center lg:col-span-6"
          >
            {/* Controlled radial glow behind illustration */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-[320px] w-[320px] rounded-full theme-glow opacity-70 sm:h-[420px] sm:w-[420px]"
            />

            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96 }}
              animate={
                prefersReducedMotion
                  ? undefined
                  : {
                      opacity: 1,
                      scale: 1,
                      x: mouseOffset.x,
                      y: mouseOffset.y,
                    }
              }
              transition={{
                opacity: { duration: 0.7, delay: 0.12 },
                scale: { duration: 0.7, delay: 0.12 },
                x: { type: "spring", stiffness: 100, damping: 20 },
                y: { type: "spring", stiffness: 100, damping: 20 },
              }}
              className="relative w-full max-w-[540px] lg:max-w-[620px]"
            >
              <Image
                src="/brand/hero-illustration.png"
                alt="SVABiT software engineering and automation illustration"
                width={1200}
                height={900}
                className="h-auto w-full object-contain drop-shadow-[0_24px_48px_rgba(0,0,0,0.45)]"
                priority
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
