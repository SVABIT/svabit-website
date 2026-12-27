"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { cn } from "@/lib/utils/cn";

const COMMUNIQ_FAQS = [
  {
    q: "What is CommuniQ?",
    a: "CommuniQ is an AI-powered spoken professional communication practice and assessment platform developed by SVABiT.",
  },
  {
    q: "Who can use CommuniQ?",
    a: "It is designed primarily for students, college placement candidates, job seekers, and early-career professionals.",
  },
  {
    q: "What types of conversations can I practise?",
    a: "Documented scenarios include job interviews, group discussions, client presentations, performance appraisals, and custom professional conversations.",
  },
  {
    q: "How does the AI conversation work?",
    a: "You speak through your microphone; the voice pipeline transcribes your speech and generates a contextual AI response in real time.",
  },
  {
    q: "Does CommuniQ evaluate communication skills?",
    a: "Yes. It evaluates spoken responses across five dimensions: Clarity, Fluency, Vocabulary Range, Grammatical Correctness, and Confidence (as a rubric-based performance indicator).",
  },
  {
    q: "Does CommuniQ provide feedback after practice?",
    a: "Yes. After each session, CommuniQ provides structured feedback highlighting strengths and areas for improvement.",
  },
  {
    q: "What is the purpose of the learning path?",
    a: "The guided learning path helps turn individual practice sessions into a structured progression over time.",
  },
  {
    q: "Does CommuniQ include gamification?",
    a: "Yes. Documented mechanisms include XP, streaks, progressive levels, and achievements.",
  },
  {
    q: "Does CommuniQ analyse eye contact or body language?",
    a: "Not in the current version. Camera-based eye-contact, facial-expression, and posture analysis are planned for future research and development.",
  },
  {
    q: "Does CommuniQ measure heart rate?",
    a: "Not in the current version. Wearable HR and HRV integration are planned future extensions.",
  },
  {
    q: "Is CommuniQ scientifically validated?",
    a: "The first-version workflow has been functionally verified, but formal empirical studies on expert-rater agreement, test-retest reliability, and learning gains are future research objectives.",
  },
  {
    q: "Is CommuniQ available on iOS?",
    a: "CommuniQ is built with Flutter; specific platform release availability is confirmed prior to public launch.",
  },
  {
    q: "Is CommuniQ only for interview preparation?",
    a: "No. It also supports group discussions, client presentations, workplace conversations, and general professional communication practice.",
  },
  {
    q: "How can an institution explore CommuniQ?",
    a: "Colleges and training organisations can contact SVABiT via the Contact page to discuss future institutional pilots.",
  },
];

export function CommuniQFAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="border-b border-border bg-background-secondary py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              FAQ
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Frequently Asked Questions.
            </h2>
          </div>
        </Reveal>

        <div className="mt-10 space-y-3">
          {COMMUNIQ_FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.q}
                className="rounded-xl border border-border bg-surface transition-colors"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                >
                  <span className="font-display text-base font-medium text-foreground">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 shrink-0 text-foreground-muted transition-transform",
                      isOpen && "rotate-180 text-accent"
                    )}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-border px-5 py-4 text-sm leading-relaxed text-foreground-muted">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
