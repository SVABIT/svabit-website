import React from "react";
import { CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";

export function CommuniQOverview() {
  return (
    <section
      id="overview"
      className="border-b border-border bg-background-secondary py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 space-y-4">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                Product Overview
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Communication is built through practice.
              </h2>
              <p className="mt-2 text-lg font-medium text-foreground">
                Move beyond passive learning and start speaking.
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="space-y-3 text-sm leading-relaxed text-foreground-muted sm:text-base">
                <p>
                  Knowing the right words is not always enough. Real communication
                  requires the ability to express ideas, respond naturally and adapt to
                  different situations.
                </p>
                <p>
                  CommuniQ creates an interactive environment where users can practise
                  professional conversations with an AI-powered conversational partner.
                </p>
                <p>
                  From job interviews to group discussions and client presentations, users
                  can practise speaking, receive structured feedback and continue learning
                  through a guided progression experience.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={0.1}>
              <div className="rounded-2xl border border-border bg-surface p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                  The Core Learning Loop
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {[
                    "Practise",
                    "Speak",
                    "Understand",
                    "Evaluate",
                    "Improve",
                    "Progress",
                  ].map((step, idx, arr) => (
                    <React.Fragment key={step}>
                      <span className="rounded-lg border border-border bg-background-secondary px-3 py-1.5 font-display text-xs font-semibold text-foreground">
                        {step}
                      </span>
                      {idx < arr.length - 1 && (
                        <span className="text-xs text-accent" aria-hidden="true">
                          →
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </div>

                <ul className="mt-6 space-y-2.5 border-t border-border pt-5">
                  {[
                    "Job interviews & behavioural Q&A",
                    "Group discussions & collaborative speaking",
                    "Client presentations & solution walkthroughs",
                    "Performance appraisals & workplace conversations",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-sm text-foreground-muted"
                    >
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
