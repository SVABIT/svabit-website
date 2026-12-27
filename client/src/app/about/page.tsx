import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { FoundersSection } from "@/components/corporate/FoundersSection";
import { PRODUCTS_CATALOG } from "@/config/products";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/animations/Reveal";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "SVABiT is a product-focused technology company transforming real-world challenges into intelligent, practical, and scalable software solutions.",
};

const CORE_VALUES = [
  {
    title: "Innovation",
    description:
      "We explore new technical approaches where they solve real bottlenecks rather than chasing trends.",
  },
  {
    title: "Engineering Excellence",
    description:
      "We care about clean architecture, maintainable code, and reliable software systems.",
  },
  {
    title: "Problem-First Thinking",
    description:
      "Every product begins with understanding the user and the operational problem before choosing the stack.",
  },
  {
    title: "Transparency",
    description:
      "We communicate honestly about what is built, what is in discovery, and what is planned.",
  },
  {
    title: "Continuous Learning",
    description:
      "We test assumptions, gather feedback, and refine our products with every iteration.",
  },
  {
    title: "Collaboration",
    description:
      "We build closely as a founding engineering team and alongside early adopters.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        badge="ABOUT SVABiT"
        title="Building Technology With Purpose."
        description="SVABiT is a product-focused technology company focused on transforming real-world challenges into intelligent, practical and scalable software solutions."
      />

      {/* Who We Are */}
      <section className="border-b border-border bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                Who We Are
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground">
                A founder-led software company built for the long term.
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-4 text-base leading-relaxed text-foreground-muted">
              <p>
                SVABiT is a software and technology company dedicated to building
                proprietary digital products. Rather than operating as a service agency,
                we focus on engineering scalable software that addresses recurring
                real-world challenges.
              </p>
              <p>
                We are starting with two independent products—Digital Marketing (for
                marketing operations and agency workflows) and CommuniQ (for AI-powered
                spoken communication practice)—with a long-term vision to expand into
                additional industries where thoughtful software and practical AI create
                measurable value.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="border-b border-border bg-background-secondary py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
            <Reveal>
              <div className="border-l-2 border-accent pl-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                  Our Vision
                </p>
                <p className="mt-3 font-display text-2xl font-semibold leading-snug text-foreground">
                  Build intelligent, scalable and reliable technology products that
                  simplify complex processes across industries.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="border-l-2 border-border pl-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-foreground-muted">
                  Our Mission
                </p>
                <p className="mt-3 font-display text-2xl font-semibold leading-snug text-foreground">
                  Solve meaningful problems through thoughtful engineering, intelligent
                  automation and accessible software.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="border-b border-border bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              Our Core Values
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground">
              Principles that guide how we engineer.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_VALUES.map((val, idx) => (
              <Reveal key={val.title} delay={idx * 0.04}>
                <div className="border-t border-border pt-5">
                  <h3 className="font-display text-lg font-semibold text-foreground">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
                    {val.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Product Philosophy */}
      <section className="border-b border-border bg-background-secondary py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">
            Our Product Philosophy
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            We Build Products, Not Just Features.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-foreground-muted">
            SVABiT focuses on identifying genuine problems, understanding users, validating
            solutions, and developing products that deliver practical value—not adding
            complexity for its own sake.
          </p>
        </div>
      </section>

      {/* Founders & Team */}
      <FoundersSection />

      {/* Our Products */}
      <section className="border-b border-border bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              Our Products
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground">
              Explore what we are building.
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {PRODUCTS_CATALOG.map((product) => (
              <Link
                key={product.id}
                href={product.href}
                className="group flex items-center justify-between rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent/50"
              >
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                    Product {product.number} · {product.category}
                  </span>
                  <h3 className="mt-1 font-display text-xl font-bold text-foreground">
                    {product.name}
                  </h3>
                  <p className="mt-1 text-sm text-foreground-muted">{product.subtitle}</p>
                </div>
                <ArrowRight
                  className="h-5 w-5 shrink-0 text-foreground-muted transition-transform group-hover:translate-x-1 group-hover:text-accent"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* About Page CTA */}
      <section className="border-b border-border bg-background-secondary py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-border bg-surface p-8 sm:p-12">
            <div className="max-w-2xl space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Let&apos;s Create Something Meaningful.
              </h2>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <ButtonLink href="/products" size="lg">
                  Explore Our Products
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </ButtonLink>
                <ButtonLink href="/#contact" variant="secondary" size="lg">
                  Contact SVABiT
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
