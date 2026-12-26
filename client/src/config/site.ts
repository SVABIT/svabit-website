export const SITE_CONFIG = {
  companyName: "SVABiT",
  tagline: "Engineering What's Next.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://svabit.example",
  defaultTitle: "SVABiT | Engineering What's Next.",
  defaultDescription:
    "SVABiT is a product-focused technology company building intelligent, scalable software solutions. From business automation to AI-powered applications, we turn complex challenges into practical digital products.",
  email: "hello@svabit.example",
  socials: [] as { label: string; href: string }[],
  legalNotice:
    "This document reflects the current website functionality and is structured for legal review prior to commercial publication.",
  copyrightYear: new Date().getFullYear(),
} as const;
