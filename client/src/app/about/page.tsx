import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { ArrowRight, Compass, Cpu, Eye, Layers, RefreshCw, Users } from "lucide-react";
import { FOUNDERS } from "@/config/founders";
import { PRODUCTS_CATALOG } from "@/config/products";
import { ButtonLink } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/animations/Reveal";
import { BrandArchitectureVisual } from "@/components/corporate/BrandArchitectureVisual";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "SVABIT is a founder-led technology company focused on building intelligent software products that simplify complex challenges and create meaningful value.",
};

const CORE_VALUES = [
  {
    title: "Problem-First Thinking",
    description:
      "Every product begins with understanding real operational bottlenecks before choosing the technology.",
    icon: Compass,
  },
  {
    title: "Engineering Excellence",
    description:
      "We prioritize clean architecture, maintainable code, and reliable software systems.",
    icon: Cpu,
  },
  {
    title: "Meaningful Innovation",
    description:
      "We apply artificial intelligence and automation where they create measurable, practical value.",
    icon: Layers,
  },
  {
    title: "Transparency",
    description:
      "We communicate honestly about what is built, what is in discovery, and what is planned.",
    icon: Eye,
  },
  {
    title: "Continuous Learning",
    description:
      "We test assumptions, gather feedback, and refine our products with every iteration.",
    icon: RefreshCw,
  },
  {
    title: "Collaboration",
    description:
      "We build closely as a founding engineering team and alongside early adopters.",
    icon: Users,
  },
];

const PHILOSOPHY_STAGES = [
  {
    stage: "Discover",
    description: "Understand real customer problems.",
  },
  {
    stage: "Validate",
    description: "Test assumptions and gather feedback.",
  },
  {
    stage: "Engineer",
    description: "Build practical and maintainable software.",
  },
  {
    stage: "Evolve",
    description: "Continuously improve products through feedback.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Section A — About Us Hero */}
      <section className="relative overflow-hidden border-b border-border/70 bg-gradient-to-b from-background-secondary/60 via-background to-background py-16 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-40"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-6">
              <Reveal>
                <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                  ABOUT SVABIT
                </p>
              </Reveal>
              <Reveal delay={0.05}>
                <h1 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-6xl lg:leading-[1.04]">
                  Technology with Purpose.
                </h1>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="max-w-xl text-base leading-relaxed text-foreground-muted sm:text-lg">
                  SVABIT is a founder-led technology company focused on building
                  intelligent software products that simplify complex challenges and
                  create meaningful value.
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <div className="pt-2">
                  <ButtonLink href="#founders" size="lg">
                    Meet Our Founders
                    <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                  </ButtonLink>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-6 flex items-center justify-center">
              <BrandArchitectureVisual />
            </div>
          </div>
        </div>
      </section>

      {/* Section B — Who We Are */}
      <section className="border-b border-border bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Reveal>
                <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                  Who We Are
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  A Small Team. A Long-Term Vision.
                </h2>
              </Reveal>
            </div>
            <div className="lg:col-span-7 space-y-4 text-base leading-relaxed text-foreground-muted">
              <Reveal delay={0.08}>
                <p>
                  SVABIT is a software and technology company dedicated to building
                  proprietary digital products. We started SVABIT with a shared belief
                  that thoughtful software engineering and practical AI should make
                  complex work simpler.
                </p>
              </Reveal>
              <Reveal delay={0.12}>
                <p>
                  Rather than operating as a service agency, we take a problem-first
                  approach—identifying recurring operational and communication challenges
                  and engineering scalable products across multiple industries.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Section C — Vision and Mission */}
      <section className="border-b border-border bg-background-secondary py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="flex h-full flex-col justify-between rounded-3xl bg-accent p-8 text-accent-foreground sm:p-10">
                <p className="text-xs font-semibold uppercase tracking-wider opacity-80">
                  Our Vision
                </p>
                <p className="mt-6 font-display text-2xl font-bold leading-snug sm:text-3xl">
                  To build intelligent, reliable and scalable technology products that
                  simplify complex processes across industries.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="flex h-full flex-col justify-between rounded-3xl border border-border bg-surface p-8 sm:p-10">
                <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                  Our Mission
                </p>
                <p className="mt-6 font-display text-2xl font-bold leading-snug text-foreground sm:text-3xl">
                  To solve meaningful real-world problems through thoughtful engineering,
                  practical artificial intelligence and accessible software.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section D — Meet the Founders */}
      <section id="founders" className="scroll-mt-20 border-b border-border bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                Meet the Founders
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Four Founders. One Shared Vision.
              </h2>
              <p className="text-base text-foreground-muted">
                SVABIT is driven by four co-founders who share a common commitment to
                building useful, well-engineered software products.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FOUNDERS.map((founder, idx) => (
              <Reveal key={founder.id} delay={idx * 0.05}>
                <div className="group flex h-full flex-col rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent/40">
                  <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-accent/30 bg-accent-subtle font-display text-2xl font-bold text-accent">
                    {founder.initials}
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold text-foreground">
                    {founder.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-accent">Co-Founder</p>
                  <p className="mt-3 text-sm leading-relaxed text-foreground-muted">
                    {founder.bio}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section E — Our Core Values */}
      <section className="border-b border-border bg-background-secondary py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                Our Core Values
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Good Engineering Starts With Good Principles.
              </h2>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_VALUES.map((val, idx) => {
              const Icon = val.icon;
              return (
                <Reveal key={val.title} delay={idx * 0.04}>
                  <div className="border-t border-border pt-5">
                    <Icon className="h-5 w-5 text-accent" aria-hidden="true" />
                    <h3 className="mt-3 font-display text-lg font-semibold text-foreground">
                      {val.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
                      {val.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section F — Our Product Development Philosophy */}
      <section className="border-b border-border bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                Our Product Development Philosophy
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                From a Real Problem to a Real Product.
              </h2>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PHILOSOPHY_STAGES.map((item, idx) => (
              <Reveal key={item.stage} delay={idx * 0.06}>
                <div className="relative flex h-full flex-col rounded-2xl border border-border bg-surface p-6">
                  <span className="font-display text-lg font-bold text-accent">
                    {item.stage}
                  </span>
                  <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section G — What We Are Building */}
      <section className="border-b border-border bg-background-secondary py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                What We Are Building
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Different Problems. One Shared Purpose.
              </h2>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {PRODUCTS_CATALOG.map((product) => (
              <Link
                key={product.id}
                href={product.href}
                className="group flex flex-col justify-between rounded-2xl border border-border bg-surface p-7 transition-colors hover:border-accent/50"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                      Product {product.number} · {product.category}
                    </span>
                    <Badge tone="neutral">{product.status}</Badge>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-bold text-foreground">
                    {product.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
                    {product.description}
                  </p>
                </div>
                <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-accent">
                  <span>Explore Product</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section H — Closing CTA */}
      <section className="border-b border-border bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-border bg-surface p-8 sm:p-12">
            <div className="max-w-2xl space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Let&apos;s Build Something Meaningful.
              </h2>
              <p className="text-base leading-relaxed text-foreground-muted">
                Have a challenge worth solving, an idea to share or feedback on one of
                our products? We&apos;d love to hear from you.
              </p>
              <div className="pt-2">
                <ButtonLink href="/#contact" size="lg">
                  Talk to the Team
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
