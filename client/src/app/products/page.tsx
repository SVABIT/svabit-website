import type { Metadata } from "next";
import React from "react";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { ProductsShowcaseSection } from "@/components/corporate/ProductsShowcaseSection";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Our Products",
  description:
    "Independent software products by SVABiT: Digital Marketing and CommuniQ.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        badge="SVABiT Product Portfolio"
        title="Our Products."
        description="Independent software products. One shared vision — solving real-world problems through technology."
      />
      <ProductsShowcaseSection />
      <section className="border-b border-border bg-background-secondary py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-border bg-surface p-8 sm:p-12">
            <div className="max-w-2xl space-y-4">
              <h2 className="font-display text-3xl font-bold tracking-tight text-foreground">
                Interested in collaborating or sharing feedback?
              </h2>
              <p className="text-base text-foreground-muted">
                Reach out to the SVABiT team directly on our homepage contact section.
              </p>
              <ButtonLink href="/#contact" size="lg">
                Contact SVABiT
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
