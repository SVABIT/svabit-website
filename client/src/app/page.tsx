import React from "react";
import { CorporateHero } from "@/components/corporate/CorporateHero";
import { WhatWeDoSection } from "@/components/corporate/WhatWeDoSection";
import { ProductsShowcaseSection } from "@/components/corporate/ProductsShowcaseSection";
import { CapabilitiesAccordionSection } from "@/components/corporate/CapabilitiesAccordionSection";
import { WhySvabitSection } from "@/components/corporate/WhySvabitSection";
import { CorporateContactSection } from "@/components/corporate/CorporateContactSection";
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
      <CapabilitiesAccordionSection />
      <WhySvabitSection />
      <CorporateContactSection />
      <CorporateFAQSection />
    </>
  );
}
