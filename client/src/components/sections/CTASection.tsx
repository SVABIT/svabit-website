import React from "react";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { ButtonLink } from "@/components/ui/Button";

export function CTASection() {
  return (
    <section className="relative overflow-hidden bg-background py-24 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full theme-glow opacity-80"
      />
      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
            Ready for a smarter way to run your agency?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-foreground-muted sm:text-lg">
            Join us as we build the next generation of intelligent marketing operations.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <ButtonLink href="/products/digital-marketing/early-access" size="lg" className="w-full sm:w-auto">
              Request Early Access
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/contact" variant="secondary" size="lg" className="w-full sm:w-auto">
              Contact Our Team
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
