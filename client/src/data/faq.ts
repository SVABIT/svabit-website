export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "what-is-svabit",
    question: "What is SVABIT?",
    answer:
      "SVABIT is a technology startup developing proprietary software products, starting with an intelligent marketing automation platform designed for digital marketing agencies.",
  },
  {
    id: "is-svabit-an-agency",
    question: "Is SVABIT a digital marketing agency?",
    answer:
      "No. SVABIT does not manage campaigns as an agency or sell marketing services. We develop software intended to empower existing digital marketing agencies.",
  },
  {
    id: "who-is-it-for",
    question: "Who is the platform designed for?",
    answer:
      "Digital marketing agencies, performance marketing professionals, paid media specialists, and marketing operations teams managing multiple client accounts.",
  },
  {
    id: "integrations",
    question: "Will SVABIT integrate with Google Ads and Meta Ads?",
    answer:
      "Google Ads and Meta Ads are among the advertising platforms being considered for future integrations. Google Ads is currently an initial technical research direction, and no production integrations are finalized yet.",
  },
  {
    id: "human-control",
    question: "Will AI make campaign changes automatically?",
    answer:
      "Our intended approach combines AI-assisted recommendations and configurable deterministic automation with clear rules, boundaries, and human approval mechanisms so teams stay in control.",
  },
  {
    id: "availability",
    question: "Is the platform currently available?",
    answer:
      "The platform is in its development and discovery stage. Interested agencies can register their interest for potential early access and product discovery conversations.",
  },
  {
    id: "pricing",
    question: "How much will the platform cost?",
    answer:
      "Pricing has not yet been finalized. Our first product is intended to follow a B2B subscription-based SaaS business model once MVP scope and customer requirements are validated.",
  },
];
