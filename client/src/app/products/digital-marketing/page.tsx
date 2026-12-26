import type { Metadata } from "next";
import React from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { EcosystemSection } from "@/components/sections/EcosystemSection";
import { ProblemSolutionSection } from "@/components/sections/ProblemSolutionSection";
import { WorkflowSection } from "@/components/sections/WorkflowSection";
import { PlatformCapabilities } from "@/components/sections/PlatformCapabilities";
import { ProductShowcase } from "@/components/sections/ProductShowcase";
import { HumanControlSection } from "@/components/sections/HumanControlSection";
import { BusinessOutcomes } from "@/components/sections/BusinessOutcomes";
import { EarlyAccessSection } from "@/components/sections/EarlyAccessSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "Digital Marketing — Intelligent Marketing Operations & Automation",
  description:
    "An intelligent software platform by SVABiT designed to help digital marketing agencies streamline campaign operations, automate repetitive workflows, monitor performance, and simplify client reporting.",
};

export default function DigitalMarketingProductPage() {
  return (
    <>
      <HeroSection />
      <EcosystemSection />
      <ProblemSolutionSection />
      <WorkflowSection />
      <PlatformCapabilities />
      <ProductShowcase />
      <HumanControlSection />
      <BusinessOutcomes />
      <EarlyAccessSection />
      <AboutSection />
      <FAQSection />
      <CTASection />
    </>
  );
}
