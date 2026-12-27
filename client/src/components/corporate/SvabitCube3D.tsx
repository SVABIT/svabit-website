"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

export function SvabitCube3D() {
  const prefersReducedMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -ny * 10, y: nx * 12 });
  }

  function handleMouseLeave() {
    setTilt({ x: 0, y: 0 });
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative mx-auto flex h-[320px] w-full max-w-[420px] items-center justify-center sm:h-[380px] lg:h-[440px] lg:max-w-[480px]"
      aria-hidden="true"
    >
      {/* Subtle orbital rings */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="h-[260px] w-[260px] rounded-full border border-border/40 sm:h-[320px] sm:w-[320px] lg:h-[360px] lg:w-[360px]" />
      </div>
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="h-[190px] w-[190px] rounded-full border border-accent/15 sm:h-[240px] sm:w-[240px] lg:h-[270px] lg:w-[270px]" />
      </div>

      {/* Floating 3D Isometric SVABiT Cube Composition */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                y: [0, -10, 0],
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
        className="relative flex items-center justify-center"
      >
        <svg
          viewBox="0 0 360 360"
          className="h-[270px] w-[270px] drop-shadow-[0_24px_48px_rgba(0,0,0,0.6)] sm:h-[320px] sm:w-[320px] lg:h-[370px] lg:w-[370px]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="topFace" x1="180" y1="40" x2="180" y2="175" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#D2FA52" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#D2FA52" stopOpacity="0.72" />
            </linearGradient>
            <linearGradient id="leftFace" x1="65" y1="110" x2="180" y2="305" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#252A23" />
              <stop offset="100%" stopColor="#161915" />
            </linearGradient>
            <linearGradient id="rightFace" x1="295" y1="110" x2="180" y2="305" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#2F352C" />
              <stop offset="100%" stopColor="#1A1D19" />
            </linearGradient>
          </defs>

          {/* Outer isometric wireframe */}
          <polygon
            points="180,28 310,102 310,252 180,326 50,252 50,102"
            stroke="#252A23"
            strokeWidth="1.25"
            strokeDasharray="4 4"
          />

          {/* Main Cube: Top Face (Acid Lime) */}
          <polygon
            points="180,58 286,118 180,178 74,118"
            fill="url(#topFace)"
            stroke="#D2FA52"
            strokeWidth="1.5"
          />

          {/* Main Cube: Left Face (Graphite) */}
          <polygon
            points="74,118 180,178 180,298 74,238"
            fill="url(#leftFace)"
            stroke="#363D33"
            strokeWidth="1.5"
          />

          {/* Main Cube: Right Face (Graphite) */}
          <polygon
            points="286,118 180,178 180,298 286,238"
            fill="url(#rightFace)"
            stroke="#363D33"
            strokeWidth="1.5"
          />

          {/* Inner modular lines */}
          <line x1="180" y1="178" x2="180" y2="298" stroke="#D2FA52" strokeOpacity="0.45" strokeWidth="1.5" />
          <line x1="74" y1="118" x2="180" y2="178" stroke="#F5F6F2" strokeOpacity="0.35" strokeWidth="1.25" />
          <line x1="286" y1="118" x2="180" y2="178" stroke="#F5F6F2" strokeOpacity="0.35" strokeWidth="1.25" />

          {/* Floating modular accent blocks */}
          <polygon
            points="180,22 204,35 180,48 156,35"
            fill="#121412"
            stroke="#D2FA52"
            strokeWidth="1.5"
          />
          <polygon
            points="318,164 338,175 318,186 298,175"
            fill="#252A23"
            stroke="#D2FA52"
            strokeOpacity="0.7"
            strokeWidth="1.25"
          />
          <polygon
            points="42,164 62,175 42,186 22,175"
            fill="#252A23"
            stroke="#F5F6F2"
            strokeOpacity="0.4"
            strokeWidth="1.25"
          />

          {/* Connected nodes */}
          <circle cx="180" cy="58" r="3.5" fill="#F5F6F2" />
          <circle cx="74" cy="118" r="3" fill="#D2FA52" />
          <circle cx="286" cy="118" r="3" fill="#D2FA52" />
          <circle cx="180" cy="298" r="3.5" fill="#D2FA52" />
        </svg>
      </motion.div>
    </div>
  );
}
