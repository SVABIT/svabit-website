"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

export function BrandArchitectureVisual() {
  const prefersReducedMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -ny * 8, y: nx * 10 });
  }

  function handleMouseLeave() {
    setTilt({ x: 0, y: 0 });
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative mx-auto flex h-[340px] w-full max-w-[460px] items-center justify-center sm:h-[400px] lg:h-[460px]"
      aria-hidden="true"
    >
      {/* Layered architectural rings */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="h-[300px] w-[300px] rounded-full border border-border/50 sm:h-[360px] sm:w-[360px] lg:h-[400px] lg:w-[400px]" />
      </div>
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="h-[220px] w-[220px] rotate-45 rounded-3xl border border-accent/20 sm:h-[260px] sm:w-[260px] lg:h-[290px] lg:w-[290px]" />
      </div>
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="h-[150px] w-[150px] rounded-full border border-accent/35 bg-accent/5 sm:h-[180px] sm:w-[180px]" />
      </div>

      {/* Connected geometric nodes */}
      <svg
        viewBox="0 0 460 460"
        className="pointer-events-none absolute inset-0 h-full w-full"
        fill="none"
      >
        <line x1="230" y1="50" x2="230" y2="145" stroke="#D2FA52" strokeOpacity="0.35" strokeWidth="1.25" />
        <line x1="230" y1="315" x2="230" y2="410" stroke="#D2FA52" strokeOpacity="0.35" strokeWidth="1.25" />
        <line x1="50" y1="230" x2="145" y2="230" stroke="#D2FA52" strokeOpacity="0.35" strokeWidth="1.25" />
        <line x1="315" y1="230" x2="410" y2="230" stroke="#D2FA52" strokeOpacity="0.35" strokeWidth="1.25" />

        <circle cx="230" cy="50" r="4" fill="#D2FA52" />
        <circle cx="230" cy="410" r="4" fill="#D2FA52" />
        <circle cx="50" cy="230" r="4" fill="#F5F6F2" fillOpacity="0.7" />
        <circle cx="410" cy="230" r="4" fill="#F5F6F2" fillOpacity="0.7" />
      </svg>

      {/* Central Dimensional SVABiT Brand Mark */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                y: [0, -8, 0],
                rotateX: tilt.x,
                rotateY: tilt.y,
              }
        }
        transition={{
          y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
          rotateX: { type: "spring", stiffness: 120, damping: 18 },
          rotateY: { type: "spring", stiffness: 120, damping: 18 },
        }}
        style={{ transformStyle: "preserve-3d", perspective: 900 }}
        className="relative z-10 flex h-40 w-40 items-center justify-center rounded-3xl border border-accent/40 bg-surface/90 shadow-[0_30px_70px_rgba(0,0,0,0.75)] backdrop-blur-md sm:h-48 sm:w-48"
      >
        <Image
          src="/brand/svabit-logo.png"
          alt="SVABiT"
          width={112}
          height={112}
          className="h-24 w-24 object-contain sm:h-28 sm:w-28"
          priority
        />
      </motion.div>
    </div>
  );
}

