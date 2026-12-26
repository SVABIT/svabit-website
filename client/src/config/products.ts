export interface ProductItem {
  id: string;
  number: string;
  name: string;
  category: string;
  subtitle: string;
  description: string;
  capabilities: string[];
  status: string;
  href: string;
  ctaLabel: string;
}

export const PRODUCTS_CATALOG: ProductItem[] = [
  {
    id: "digital-marketing",
    number: "01",
    name: "Digital Marketing",
    category: "Marketing Technology",
    subtitle: "Intelligent Marketing Operations & Automation.",
    description:
      "An intelligent software platform designed to help digital marketing agencies streamline campaign operations, automate repetitive workflows, monitor performance and simplify client reporting.",
    capabilities: [
      "Marketing Analytics",
      "Campaign Monitoring",
      "Workflow Automation",
      "Client Reporting",
      "Multi-client Operations",
    ],
    status: "In Discovery & Development",
    href: "/products/digital-marketing",
    ctaLabel: "Explore Product",
  },
  {
    id: "communiq",
    number: "02",
    name: "CommuniQ",
    category: "AI & Communication Technology",
    subtitle: "Smarter Communication Through Intelligent Assessment.",
    description:
      "CommuniQ is an AI-assisted communication practice and assessment project designed to help users improve their speaking and communication abilities through structured analysis and personalized feedback.",
    capabilities: [
      "Speech and language assessment",
      "Pronunciation and fluency feedback",
      "Communication performance analysis",
      "Personalized improvement suggestions",
    ],
    status: "Project / In Development",
    href: "/products/communiq",
    ctaLabel: "Explore Product",
  },
];
