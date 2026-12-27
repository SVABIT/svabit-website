import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { ButtonLink } from "@/components/ui/Button";

export function CommuniQCTA() {
  return (
    <section className="border-b border-border bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-2xl border border-border bg-surface p-8 sm:p-12">
            <div className="max-w-2xl space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                CommuniQ · An SVABiT Product
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Your next conversation is an opportunity to improve.
              </h2>
              <p className="text-base leading-relaxed text-foreground-muted">
                Discover how CommuniQ brings AI-powered speaking practice, structured
                communication feedback and guided learning together.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <ButtonLink href="/contact" size="lg">
                  Contact SVABiT
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </ButtonLink>
                <Link
                  href="/"
                  className="text-sm font-medium text-foreground-muted transition-colors hover:text-accent"
                >
                  ← Back to SVABiT
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
