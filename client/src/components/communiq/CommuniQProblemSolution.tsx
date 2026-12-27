import React from "react";
import { Reveal } from "@/components/animations/Reveal";

const ITEMS = [
  {
    num: "01",
    title: "Limited Speaking Practice",
    problem: "Traditional learning often focuses on reading, videos and written exercises.",
    solution: "Interactive AI-powered speaking practice.",
  },
  {
    num: "02",
    title: "Difficulty Responding Spontaneously",
    problem: "Learners may struggle when unexpected questions arise.",
    solution: "Realistic professional roleplay scenarios.",
  },
  {
    num: "03",
    title: "Lack of Actionable Feedback",
    problem: "Learners may not understand exactly what they need to improve.",
    solution: "Five-dimensional communication evaluation.",
  },
  {
    num: "04",
    title: "Unstructured Improvement",
    problem: "Practising without clear direction makes progress difficult to understand.",
    solution: "Structured feedback and guided learning progression.",
  },
];

export function CommuniQProblemSolution() {
  return (
    <section className="border-b border-border bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              Problem &amp; Solution
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Knowing what to say is only the beginning.
            </h2>
            <p className="text-base text-foreground-muted">
              The real challenge is communicating when the moment arrives.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {ITEMS.map((item, idx) => (
            <Reveal key={item.num} delay={idx * 0.05}>
              <div className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6">
                <span className="font-display text-xs font-bold text-accent">
                  {item.num}
                </span>
                <h3 className="mt-2 font-display text-xl font-semibold text-foreground">
                  {item.title}
                </h3>
                <div className="mt-4 space-y-2 text-sm">
                  <p className="text-foreground-muted">
                    <span className="font-semibold text-foreground">Problem: </span>
                    {item.problem}
                  </p>
                  <p className="text-foreground-muted">
                    <span className="font-semibold text-accent">Solution: </span>
                    {item.solution}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
