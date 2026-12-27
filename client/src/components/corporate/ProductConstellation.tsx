"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { BarChart3, Mic, Workflow } from "lucide-react";

const MINI_BARS = [38, 56, 48, 72, 64, 88, 78];
const WAVE_BARS = [30, 62, 44, 82, 54, 90, 48, 70, 38, 60];

export function ProductConstellation() {
  const prefersReducedMotion = useReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setOffset({ x: nx * 14, y: ny * 10 });
  }

  function handleMouseLeave() {
    setOffset({ x: 0, y: 0 });
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative mx-auto w-full max-w-[520px] select-none"
    >
      {/* Desktop / Tablet Spatial Constellation */}
      <div className="relative hidden h-[420px] w-full sm:block lg:h-[460px]">
        {/* Connecting SVG Paths */}
        <svg
          viewBox="0 0 520 460"
          className="pointer-events-none absolute inset-0 h-full w-full"
          fill="none"
          aria-hidden="true"
        >
          {/* Subtle orbital rings */}
          <circle
            cx="260"
            cy="230"
            r="155"
            stroke="#252A23"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <circle
            cx="260"
            cy="230"
            r="105"
            stroke="#D2FA52"
            strokeOpacity="0.16"
            strokeWidth="1"
          />

          {/* Path: Hub -> Digital Marketing (top-right) */}
          <path
            d="M 260 230 C 310 175, 340 130, 385 105"
            stroke="#D2FA52"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
          {/* Path: Hub -> CommuniQ (bottom-left) */}
          <path
            d="M 260 230 C 205 285, 175 325, 130 355"
            stroke="#D2FA52"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />

          {/* Connection nodes */}
          <circle cx="385" cy="105" r="3.5" fill="#D2FA52" />
          <circle cx="130" cy="355" r="3.5" fill="#D2FA52" />
        </svg>

        {/* Central SVABiT Brand Hub */}
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { x: offset.x * 0.35, y: offset.y * 0.35 }
          }
          transition={{ type: "spring", stiffness: 120, damping: 20 }}
          className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2"
        >
          <div className="relative flex h-28 w-28 items-center justify-center rounded-2xl border border-accent/40 bg-surface/95 shadow-[0_20px_50px_rgba(0,0,0,0.65)] backdrop-blur-md">
            <Image
              src="/brand/svabit-logo.png"
              alt="SVABiT"
              width={64}
              height={64}
              className="h-16 w-16 object-contain"
              priority
            />
            <span className="absolute -bottom-3 rounded-full border border-border bg-background-secondary px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-accent">
              SVABiT Core
            </span>
          </div>
        </motion.div>

        {/* Top-Right Fragment: Product 01 — Digital Marketing */}
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  y: [0, -6, 0],
                  x: offset.x * 0.75,
                }
          }
          transition={{
            y: { duration: 5.5, repeat: Infinity, ease: "easeInOut" },
            x: { type: "spring", stiffness: 100, damping: 18 },
          }}
          className="absolute right-0 top-4 z-10 w-[235px]"
        >
          <Link
            href="/products/digital-marketing"
            className="block rounded-2xl border border-border bg-surface/90 p-4 shadow-xl backdrop-blur-md transition-colors hover:border-accent/50"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-accent">
                <BarChart3 className="h-3.5 w-3.5" aria-hidden="true" />
                Digital Marketing
              </span>
              <span className="text-[10px] text-foreground-muted">01</span>
            </div>

            {/* Mini Analytics Bars */}
            <div
              className="mt-3 flex h-12 items-end gap-1.5 rounded-lg border border-border/70 bg-background-secondary/80 px-2.5 py-2"
              aria-hidden="true"
            >
              {MINI_BARS.map((h, i) => (
                <span
                  key={i}
                  className="flex-1 rounded-sm bg-accent/75"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>

            <div className="mt-2.5 flex items-center justify-between text-[11px] text-foreground-muted">
              <span className="inline-flex items-center gap-1">
                <Workflow className="h-3 w-3 text-accent" aria-hidden="true" />
                Ops &amp; Automation
              </span>
              <span className="text-accent">→</span>
            </div>
          </Link>
        </motion.div>

        {/* Bottom-Left Fragment: Product 02 — CommuniQ */}
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  y: [0, 6, 0],
                  x: offset.x * -0.65,
                }
          }
          transition={{
            y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
            x: { type: "spring", stiffness: 100, damping: 18 },
          }}
          className="absolute bottom-4 left-0 z-10 w-[235px]"
        >
          <Link
            href="/products/communiq"
            className="block rounded-2xl border border-border bg-surface/90 p-4 shadow-xl backdrop-blur-md transition-colors hover:border-accent/50"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-accent">
                <Mic className="h-3.5 w-3.5" aria-hidden="true" />
                CommuniQ
              </span>
              <span className="text-[10px] text-foreground-muted">02</span>
            </div>

            {/* Mini Voice Waveform */}
            <div
              className="mt-3 flex h-12 items-center justify-center gap-1.5 rounded-lg border border-border/70 bg-background-secondary/80 px-2.5"
              aria-hidden="true"
            >
              {WAVE_BARS.map((h, i) => (
                <span
                  key={i}
                  className="w-1.5 rounded-full bg-accent/80"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>

            <div className="mt-2.5 flex items-center justify-between text-[11px] text-foreground-muted">
              <span>Voice · Roleplay · 5D Eval</span>
              <span className="text-accent">→</span>
            </div>
          </Link>
        </motion.div>
      </div>

      {/* Mobile Stacked Constellation */}
      <div className="flex flex-col items-center gap-4 sm:hidden">
        <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-accent/40 bg-surface shadow-lg">
          <Image
            src="/brand/svabit-logo.png"
            alt="SVABiT"
            width={48}
            height={48}
            className="h-12 w-12 object-contain"
          />
        </div>
        <div className="grid w-full grid-cols-2 gap-3">
          <Link
            href="/products/digital-marketing"
            className="rounded-xl border border-border bg-surface p-3.5 text-left"
          >
            <p className="text-[11px] font-semibold uppercase tracking-wider text-accent">
              01 · Digital Marketing
            </p>
            <p className="mt-1 text-xs text-foreground-muted">
              Analytics &amp; Automation
            </p>
          </Link>
          <Link
            href="/products/communiq"
            className="rounded-xl border border-border bg-surface p-3.5 text-left"
          >
            <p className="text-[11px] font-semibold uppercase tracking-wider text-accent">
              02 · CommuniQ
            </p>
            <p className="mt-1 text-xs text-foreground-muted">
              Voice &amp; AI Roleplay
            </p>
          </Link>
        </div>
      </div>
    </div>
  );
}
