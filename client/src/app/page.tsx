import React from "react";
import { CorporateHero } from "@/components/corporate/CorporateHero";
import { WhatWeDoSection } from "@/components/corporate/WhatWeDoSection";
import { ProductsShowcaseSection } from "@/components/corporate/ProductsShowcaseSection";
import { HowWeBuildSection } from "@/components/corporate/HowWeBuildSection";
import { CorporateAboutSection } from "@/components/corporate/CorporateAboutSection";
import { FoundersSection } from "@/components/corporate/FoundersSection";
import { WhySvabitSection } from "@/components/corporate/WhySvabitSection";
import { CorporateCTASection } from "@/components/corporate/CorporateCTASection";
import { CorporateFAQSection } from "@/components/corporate/CorporateFAQSection";
import { SITE_CONFIG } from "@/config/site";

export default function HomePage() {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.companyName,
    url: SITE_CONFIG.siteUrl,
    description: SITE_CONFIG.defaultDescription,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <CorporateHero />
      <WhatWeDoSection />
      <ProductsShowcaseSection />
      <HowWeBuildSection />
      <CorporateAboutSection />
      <FoundersSection />
      <WhySvabitSection />
      <CorporateCTASection />
      <CorporateFAQSection />
    </>
  );
}
