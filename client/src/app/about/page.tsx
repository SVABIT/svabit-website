import type { Metadata } from "next";
import { CheckCircle2, Compass, Layers, Target } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { CTASection } from "@/components/sections/CTASection";
import { FOUNDERS } from "@/config/founders";

export const metadata: Metadata = {
  title: "About SVABIT",
  description:
    "Learn about SVABIT, a founder-led product technology startup building proprietary software products across industries.",
};

const PHILOSOPHY = [
  "Identify genuine problems before building solutions.",
  "Validate customer needs before finalizing the MVP.",
  "Build proprietary software products.",
  "Use AI only where it provides real value.",
  "Use conventional software and deterministic automation wherever appropriate.",
  "Focus on long-term customer value.",
  "Maintain transparency, reliability, and human control.",
  "Build scalable and maintainable technology.",
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        badge="Parent Technology Company"
        title="Engineering technology for real-world problems."
        description="SVABIT is a product-based technology startup founded by four engineers with the vision of building proprietary software products that solve meaningful operational and business challenges across industries."
      />

      <section className="border-b border-border/70 bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-border bg-surface p-6">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-subtle text-accent">
              <Compass className="h-5 w-5" />
            </span>
            <h2 className="mt-4 font-display text-xl font-bold text-foreground">Vision</h2>
            <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
              Build intelligent, scalable, reliable technology products that simplify complex
              business processes across industries.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-6">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-subtle text-accent">
              <Target className="h-5 w-5" />
            </span>
            <h2 className="mt-4 font-display text-xl font-bold text-foreground">Mission</h2>
            <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
              Solve meaningful business problems through thoughtful engineering, intelligent
              automation, and accessible software.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-6">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-subtle text-accent">
              <Layers className="h-5 w-5" />
            </span>
            <h2 className="mt-4 font-display text-xl font-bold text-foreground">
              Why start with marketing automation
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
              Digital marketing agencies juggle multi-client complexity across fragmented tools—a
              clear opportunity for connected, human-controlled software.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-border/70 bg-background-secondary/40 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
            Our Philosophy
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {PHILOSOPHY.map((item) => (
              <div
                key={item}
                className="flex items-start gap-2.5 rounded-xl border border-border bg-surface p-4 text-sm text-foreground"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border/70 bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
              Founding Team
            </h2>
            <p className="mt-2 text-sm text-foreground-muted">
              SVABIT is currently founder-led. All four co-founders are actively involved in
              product discovery, engineering, and design.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FOUNDERS.map((founder) => (
              <div key={founder.id} className="rounded-2xl border border-border bg-surface p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-subtle text-sm font-bold text-accent">
                  {founder.initials}
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-foreground">
                  {founder.name}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-accent">{founder.focusArea}</p>
                <p className="mt-3 text-xs leading-relaxed text-foreground-muted">{founder.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
