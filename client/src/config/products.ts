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
    subtitle: "AI-Powered Spoken Communication Practice.",
    description:
      "An AI-powered communication platform that helps learners practise realistic professional conversations, understand their speaking performance through structured feedback and develop their communication skills through guided learning.",
    capabilities: [
      "AI-Powered Roleplay",
      "Real-Time Voice Interaction",
      "Five-Dimensional Assessment",
      "Structured Feedback",
      "Guided Learning",
      "Gamified Progress",
    ],
    status: "Project / In Development",
    href: "/products/communiq",
    ctaLabel: "Explore Product",
  },
];
