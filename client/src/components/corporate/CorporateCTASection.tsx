import React from "react";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { ButtonLink } from "@/components/ui/Button";

export function CorporateCTASection() {
  return (
    <section className="border-b border-border bg-background-secondary py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-2xl border border-border bg-surface p-8 sm:p-12">
            <div className="max-w-2xl space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Have a Problem Worth Solving?
              </h2>
              <p className="text-base leading-relaxed text-foreground-muted">
                Whether you want to explore our products, discuss a collaboration or share
                a business challenge, we would love to hear from you.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <ButtonLink href="/contact" size="lg">
                  Get in Touch
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </ButtonLink>
                <ButtonLink href="/products" variant="secondary" size="lg">
                  Explore Our Products
                </ButtonLink>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
