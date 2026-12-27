import React from "react";
import { Reveal } from "@/components/animations/Reveal";

const USE_CASES = [
  {
    title: "Interview Preparation",
    description: "Practise professional and behavioural interview questions.",
  },
  {
    title: "Group Discussions",
    description: "Practise expressing and organising ideas in group conversations.",
  },
  {
    title: "Client Presentations",
    description: "Practise explaining ideas, solutions and recommendations.",
  },
  {
    title: "Workplace Communication",
    description: "Practise professional conversations and performance appraisals.",
  },
  {
    title: "Professional Development",
    description: "Build consistent communication-practice habits.",
  },
];

export function CommuniQUseCases() {
  return (
    <section className="border-b border-border bg-background-secondary py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              Use Cases
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Communication matters in every professional setting.
            </h2>
            <p className="text-base text-foreground-muted">
              Built for students, college placement candidates, job seekers, and
              early-career professionals.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {USE_CASES.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 0.04}>
              <div className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6">
                <h3 className="font-display text-lg font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
