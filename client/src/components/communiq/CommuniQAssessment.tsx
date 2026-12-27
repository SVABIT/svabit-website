"use client";

import React from "react";
import {
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
} from "recharts";
import { Reveal } from "@/components/animations/Reveal";

const DIMENSIONS = [
  {
    name: "Clarity",
    score: 7.8,
    description: "How clearly and logically the user expresses an idea.",
  },
  {
    name: "Fluency",
    score: 7.4,
    description: "How smoothly the user communicates without unnecessary interruption.",
  },
  {
    name: "Vocabulary Range",
    score: 7.6,
    description: "How varied and appropriate the user's word choice is.",
  },
  {
    name: "Grammatical Correctness",
    score: 8.1,
    description: "How correctly words and sentence structures are used.",
  },
  {
    name: "Confidence",
    score: 7.5,
    description:
      "How effectively the response communicates assurance and composure according to the system's rubric (a communication-performance indicator, not psychological measurement).",
  },
];

const RADAR_DATA = DIMENSIONS.map((d) => ({
  dimension: d.name === "Grammatical Correctness" ? "Grammar" : d.name,
  score: d.score,
  fullMark: 10,
}));

export function CommuniQAssessment() {
  return (
    <section
      id="assessment"
      className="border-b border-border bg-background-secondary py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              Five-Dimensional Assessment
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Communication is more than a single score.
            </h2>
            <p className="text-base text-foreground-muted">
              Understand the different dimensions that shape your speaking performance.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-border bg-surface p-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                  Sample Dimension Profile
                </span>
                <span className="text-[11px] text-foreground-muted">
                  Illustrative scores
                </span>
              </div>
              <div className="mt-4 h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="72%" data={RADAR_DATA}>
                    <PolarGrid stroke="rgba(245, 246, 242, 0.14)" />
                    <PolarAngleAxis
                      dataKey="dimension"
                      tick={{ fill: "#a1a1aa", fontSize: 11 }}
                    />
                    <Radar
                      name="Sample"
                      dataKey="score"
                      stroke="#D2FA52"
                      fill="#D2FA52"
                      fillOpacity={0.22}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
              <p className="mt-2 text-center text-[11px] text-foreground-muted">
                Illustrative interface — not actual user performance data.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {DIMENSIONS.map((dim) => (
              <div
                key={dim.name}
                className="rounded-xl border border-border bg-surface p-5"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-base font-semibold text-foreground">
                    {dim.name}
                  </h3>
                  <span className="font-display text-sm font-bold text-accent">
                    {dim.score}/10
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-foreground-muted">
                  {dim.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
