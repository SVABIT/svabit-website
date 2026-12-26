"use client";

import React, { useState } from "react";
import { AlertTriangle, CheckCircle2 } from "lucide-react";
import { PROBLEM_COMPARISON } from "@/data/features";
import { Reveal } from "@/components/animations/Reveal";
import { cn } from "@/lib/utils/cn";

export function ProblemSolutionSection() {
  const [view, setView] = useState<"compare" | "traditional" | "unified">("compare");

  return (
    <section className="border-b border-border/70 bg-background-secondary/40 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              Why Agencies Need a Better Layer
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Your agency shouldn&apos;t have to manage everything manually.
            </h2>
            <p className="mt-4 text-base text-foreground-muted">
              As client accounts multiply, disconnected tools and repetitive checks slow down even
              experienced teams. These operational patterns guide our product discovery.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Comparison view mode"
            className="inline-flex rounded-lg border border-border bg-surface p-1 self-start"
          >
            {[
              { id: "compare", label: "Side by Side" },
              { id: "traditional", label: "Today" },
              { id: "unified", label: "SVABIT Vision" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={view === tab.id}
                onClick={() => setView(tab.id as typeof view)}
                className={cn(
                  "rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                  view === tab.id
                    ? "bg-accent text-accent-foreground font-semibold"
                    : "text-foreground-muted hover:text-foreground"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4">
          {PROBLEM_COMPARISON.map((item, idx) => (
            <Reveal key={item.category} delay={idx * 0.04}>
              <div
                className={cn(
                  "grid grid-cols-1 overflow-hidden rounded-xl border border-border bg-surface",
                  view === "compare" && "lg:grid-cols-12"
                )}
              >
                <div
                  className={cn(
                    "flex items-center border-b border-border bg-background-secondary/60 px-5 py-3.5 lg:border-b-0",
                    view === "compare" ? "lg:col-span-2 lg:border-r" : "border-b"
                  )}
                >
                  <span className="text-xs font-semibold uppercase tracking-wider text-foreground">
                    {item.category}
                  </span>
                </div>

                {(view === "compare" || view === "traditional") && (
                  <div
                    className={cn(
                      "flex items-start gap-3 px-5 py-4",
                      view === "compare" && "lg:col-span-5 lg:border-r lg:border-border"
                    )}
                  >
                    <AlertTriangle
                      className="mt-0.5 h-4 w-4 shrink-0 text-warning"
                      aria-hidden="true"
                    />
                    <div>
                      <span className="block text-[11px] font-medium uppercase tracking-wider text-foreground-muted">
                        Traditional Operations
                      </span>
                      <p className="mt-1 text-sm text-foreground-muted">{item.traditional}</p>
                    </div>
                  </div>
                )}

                {(view === "compare" || view === "unified") && (
                  <div
                    className={cn(
                      "flex items-start gap-3 px-5 py-4 bg-accent-subtle/30",
                      view === "compare" && "lg:col-span-5"
                    )}
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <div>
                      <span className="block text-[11px] font-medium uppercase tracking-wider text-accent">
                        SVABIT&apos;s Unified Vision
                      </span>
                      <p className="mt-1 text-sm font-medium text-foreground">{item.svabitVision}</p>
                    </div>
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
