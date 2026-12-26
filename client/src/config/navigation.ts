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
        description: "AI-assisted communication practice and assessment project.",
        iconName: "Mic",
      },
      {
        title: "All Products",
        href: "/products",
        description: "Explore the full SVABiT product ecosystem.",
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
    id: "team",
    label: "Our Team",
    href: "/#founders",
  },
  {
    id: "contact",
    label: "Contact",
    href: "/contact",
  },
];

export const FOOTER_COLUMNS = [
  {
    heading: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Our Founders", href: "/#founders" },
      { label: "Contact", href: "/contact" },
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
    heading: "Explore",
    links: [
      { label: "Our Approach", href: "/#how-we-build" },
      { label: "Products", href: "/products" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms & Conditions", href: "/terms" },
    ],
  },
] as const;
