import React from "react";
import { ContactForm } from "@/components/forms/ContactForm";
import { Reveal } from "@/components/animations/Reveal";
import { BrandMark } from "@/components/ui/BrandMark";

export function CorporateContactSection() {
  return (
    <section
      id="contact"
      className="scroll-mt-20 border-b border-border bg-background py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5 space-y-6">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                Contact SVABiT
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Have a Problem Worth Solving?
              </h2>
              <p className="mt-3 text-base leading-relaxed text-foreground-muted">
                Whether you want to explore our products, discuss a collaboration or share
                a business challenge, we would love to hear from you.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="rounded-2xl border border-border bg-surface p-6 space-y-3">
                <BrandMark />
                <p className="text-xs leading-relaxed text-foreground-muted">
                  Direct inquiries go straight to the SVABiT founding team.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
                <ContactForm />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
