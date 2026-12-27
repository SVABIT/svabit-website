export interface NavItem {
  title: string;
  href: string;
  description: string;
  iconName:
    | "Layers"
    | "TrendingUp"
    | "Workflow"
    | "BarChart3"
    | "Building2"
    | "Target"
    | "BookOpen"
    | "HelpCircle"
    | "Compass"
    | "Mail"
    | "Mic"
    | "Grid";
}

export interface NavLink {
  id: string;
  label: string;
  href?: string;
  items?: NavItem[];
}

export const NAV_LINKS: NavLink[] = [
  {
    id: "home",
    label: "Home",
    href: "/",
  },
  {
    id: "products",
    label: "Products",
    items: [
      {
        title: "Digital Marketing",
        href: "/products/digital-marketing",
        description: "AI-powered marketing operations and automation platform for agencies.",
        iconName: "TrendingUp",
      },
      {
        title: "CommuniQ",
        href: "/products/communiq",
        description: "AI-powered spoken communication practice and assessment platform.",
        iconName: "Mic",
      },
      {
        title: "All Products",
        href: "/products",
        description: "Explore the full SVABiT product portfolio.",
        iconName: "Grid",
      },
    ],
  },
  {
    id: "about",
    label: "About Us",
    href: "/about",
  },
  {
    id: "contact",
    label: "Contact",
    href: "/#contact",
  },
];

export const FOOTER_COLUMNS = [
  {
    heading: "Company",
    links: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about" },
      { label: "Products", href: "/products" },
    ],
  },
  {
    heading: "Products",
    links: [
      { label: "Digital Marketing", href: "/products/digital-marketing" },
      { label: "CommuniQ", href: "/products/communiq" },
    ],
  },
  {
    heading: "Contact",
    links: [{ label: "Contact SVABiT", href: "/#contact" }],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
  },
] as const;
