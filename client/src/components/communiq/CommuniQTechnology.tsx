import React from "react";
import { Reveal } from "@/components/animations/Reveal";

const STACK = [
  { layer: "Mobile frontend", tech: "Flutter", role: "Mobile application and interaction" },
  {
    layer: "Application backend",
    tech: "Node.js / Express",
    role: "Application APIs, sessions and authentication",
  },
  { layer: "AI backend", tech: "Python / FastAPI", role: "AI orchestration and evaluation" },
  {
    layer: "Database",
    tech: "Firebase Firestore",
    role: "User, scenario, session and progress data",
  },
  { layer: "File storage", tech: "Firebase Storage", role: "Audio and binary assets" },
  {
    layer: "Media transport",
    tech: "WebRTC / LiveKit",
    role: "Real-time audio communication & session transport",
  },
  {
    layer: "Speech-to-text",
    tech: "Groq-hosted Whisper V3",
    role: "Speech transcription",
  },
  { layer: "Voice processing", tech: "VAD", role: "Speech boundary detection" },
  {
    layer: "Language model",
    tech: "Hosted LLM",
    role: "Scenario-conditioned conversational responses",
  },
  {
    layer: "Text-to-speech",
    tech: "Microsoft Edge-TTS",
    role: "AI voice output, as documented",
  },
];

const VOICE_PIPELINE = [
  "Microphone Input",
  "Flutter App",
  "WebRTC / LiveKit",
  "Voice Activity Detection",
  "Whisper V3 (Groq)",
  "Scenario-Conditioned LLM",
  "Text-to-Speech",
  "AI Voice Response",
];

const EVAL_PIPELINE = [
  "Spoken Response / Transcript",
  "Evaluation Service (FastAPI)",
  "Five Communication Dimensions",
  "Structured Feedback",
  "Session Report & Learning Progress (Firestore)",
];

export function CommuniQTechnology() {
  return (
    <section
      id="technology"
      className="border-b border-border bg-background-secondary py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              AI &amp; Technology
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Built around an intelligent conversation pipeline.
            </h2>
            <p className="text-base text-foreground-muted">
              From spoken input to contextual response and structured evaluation.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 overflow-hidden rounded-2xl border border-border bg-surface">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-border bg-background-secondary text-xs uppercase tracking-wider text-foreground-muted">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Layer</th>
                    <th className="px-4 py-3 font-semibold">Technology</th>
                    <th className="px-4 py-3 font-semibold">Responsibility</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {STACK.map((row) => (
                    <tr key={row.layer}>
                      <td className="px-4 py-3 font-medium text-foreground">
                        {row.layer}
                      </td>
                      <td className="px-4 py-3 text-accent">{row.tech}</td>
                      <td className="px-4 py-3 text-foreground-muted">{row.role}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-border bg-surface p-6">
              <h3 className="font-display text-base font-semibold text-foreground">
                Real-Time Voice Pipeline
              </h3>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {VOICE_PIPELINE.map((node, idx) => (
                  <React.Fragment key={node}>
                    <span className="rounded-lg border border-border bg-background-secondary px-2.5 py-1 text-xs text-foreground">
                      {node}
                    </span>
                    {idx < VOICE_PIPELINE.length - 1 && (
                      <span className="text-xs text-accent" aria-hidden="true">
                        →
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-surface p-6">
              <h3 className="font-display text-base font-semibold text-foreground">
                Separate Evaluation Pipeline
              </h3>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {EVAL_PIPELINE.map((node, idx) => (
                  <React.Fragment key={node}>
                    <span className="rounded-lg border border-border bg-background-secondary px-2.5 py-1 text-xs text-foreground">
                      {node}
                    </span>
                    {idx < EVAL_PIPELINE.length - 1 && (
                      <span className="text-xs text-accent" aria-hidden="true">
                        →
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
