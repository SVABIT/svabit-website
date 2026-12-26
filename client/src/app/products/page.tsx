import type { Metadata } from "next";
import React from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { ProductsShowcaseSection } from "@/components/corporate/ProductsShowcaseSection";
import { CorporateCTASection } from "@/components/corporate/CorporateCTASection";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore the software products built by SVABiT, including Digital Marketing and CommuniQ.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        badge="SVABiT Ecosystem"
        title="Products Built to Solve Real Problems."
        description="SVABiT develops proprietary software products across industries. Explore our current products in discovery and development."
      />
      <ProductsShowcaseSection />
      <CorporateCTASection />
    </>
  );
}
