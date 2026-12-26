export interface WorkflowStage {
  id: "connect" | "understand" | "plan" | "act" | "learn";
  step: string;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  metricLabel: string;
  metricValue: string;
}

export const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    id: "connect",
    step: "01",
    title: "Connect",
    tagline: "Unify client context and data sources",
    description:
      "Bring together client information, marketing objectives, advertising accounts, and performance data inside one structured agency workspace.",
    highlights: [
      "Client brand profiles & goals",
      "Advertising account context",
      "Centralized creative & audience notes",
    ],
    metricLabel: "Workspace Layer",
    metricValue: "Multi-Client Context",
  },
  {
    id: "understand",
    step: "02",
    title: "Understand",
    tagline: "Turn scattered signals into clarity",
    description:
      "Analyze historical trends, campaign performance, budgets, customer context, and potential optimization opportunities across accounts.",
    highlights: [
      "Budget pacing variance checks",
      "Cross-channel performance trends",
      "Anomaly & inefficiency detection",
    ],
    metricLabel: "Analysis Layer",
    metricValue: "Continuous Signals",
  },
  {
    id: "plan",
    step: "03",
    title: "Plan",
    tagline: "Organize strategies with intent",
    description:
      "Generate structured recommendations and organize marketing workflows aligned with each client's specific objectives and guardrails.",
    highlights: [
      "Prioritized action recommendations",
      "Campaign structure suggestions",
      "Scheduled workflow blueprints",
    ],
    metricLabel: "Strategy Layer",
    metricValue: "Goal-Aligned Plans",
  },
  {
    id: "act",
    step: "04",
    title: "Act",
    tagline: "Execute with rules and human approval",
    description:
      "Assist with routine campaign operations using configurable automation rules, budget limits, and explicit human approval requirements.",
    highlights: [
      "Rule-based validation checks",
      "One-click approval queues",
      "Recorded execution history",
    ],
    metricLabel: "Control Layer",
    metricValue: "Approval-Gated",
  },
  {
    id: "learn",
    step: "05",
    title: "Learn",
    tagline: "Close the loop with measurable feedback",
    description:
      "Evaluate performance outcomes, generate clear client-ready insights, and continuously refine future marketing decisions.",
    highlights: [
      "Outcome tracking vs. targets",
      "Structured client summaries",
      "Iterative workflow refinement",
    ],
    metricLabel: "Feedback Layer",
    metricValue: "Compounding Context",
  },
];

export interface ProblemComparisonItem {
  category: string;
  traditional: string;
  svabitVision: string;
}

export const PROBLEM_COMPARISON: ProblemComparisonItem[] = [
  {
    category: "Ecosystem",
    traditional: "Disconnected ad managers, spreadsheets, docs, and reporting tools.",
    svabitVision: "Connected client context inside a unified operational workspace.",
  },
  {
    category: "Client Knowledge",
    traditional: "Scattered brand guidelines, goals, and approvals across chats and folders.",
    svabitVision: "Centralized client workspace with structured brand and goal context.",
  },
  {
    category: "Routine Work",
    traditional: "Repetitive setup, pacing checks, search term reviews, and formatting.",
    svabitVision: "Streamlined routine tasks assisted by rules and practical AI.",
  },
  {
    category: "Reporting",
    traditional: "Manual data consolidation and recurring slide or sheet preparation.",
    svabitVision: "Unified analytics with structured, review-ready performance summaries.",
  },
  {
    category: "Monitoring",
    traditional: "Reactive checks after overspend or declining efficiency occurs.",
    svabitVision: "Proactive anomaly flags and pacing insights surfaced early.",
  },
  {
    category: "Governance",
    traditional: "Fragmented approvals with limited visibility into who changed what.",
    svabitVision: "Structured approval queues, boundaries, and traceable activity logs.",
  },
];

export interface LongTermModule {
  id: string;
  number: string;
  title: string;
  summary: string;
  capabilities: string[];
}

export const LONG_TERM_MODULES: LongTermModule[] = [
  {
    id: "agency-client",
    number: "01",
    title: "Agency & Client Management",
    summary: "A structured operating foundation for managing multi-client agency accounts.",
    capabilities: [
      "Centralized workspace",
      "Client onboarding & profiles",
      "Creative asset organization",
      "Roles & approval permissions",
    ],
  },
  {
    id: "research-strategy",
    number: "02",
    title: "Marketing Research & Strategy",
    summary: "Organize market research, audience context, and opportunity discovery.",
    capabilities: [
      "Competitor & market research",
      "Audience & keyword insights",
      "Campaign planning briefs",
      "Data-driven recommendations",
    ],
  },
  {
    id: "paid-ads",
    number: "03",
    title: "Paid Advertising Automation",
    summary: "Google Ads as an initial research direction, with multi-channel expansion envisioned.",
    capabilities: [
      "Campaign structure workflows",
      "Search term & negative keyword review",
      "Budget pacing & alerts",
      "Approval-based modifications",
    ],
  },
  {
    id: "content-creative",
    number: "04",
    title: "Content & Creative Intelligence",
    summary: "Brand-aware creative assistance designed for review-driven agency teams.",
    capabilities: [
      "Ad copy & headline suggestions",
      "Creative variations",
      "Brand guideline alignment",
      "Review & approval flows",
    ],
  },
  {
    id: "social-ops",
    number: "05",
    title: "Social Media Operations",
    summary: "Coordinate content planning, calendars, and cross-platform workflows.",
    capabilities: [
      "Content calendars",
      "Post scheduling workflows",
      "Team approval steps",
      "Engagement tracking",
    ],
  },
  {
    id: "seo-organic",
    number: "06",
    title: "SEO & Organic Marketing",
    summary: "Connect organic search insights alongside paid acquisition workflows.",
    capabilities: [
      "SEO health audits",
      "Keyword opportunity mapping",
      "Content optimization notes",
      "Visibility trend tracking",
    ],
  },
  {
    id: "analytics-reporting",
    number: "07",
    title: "Analytics & Reporting",
    summary: "Consolidate key KPIs into clear, consistent client reporting.",
    capabilities: [
      "Unified KPI dashboards",
      "Spend, CPA & ROAS tracking",
      "AI-assisted summaries",
      "Exportable client reports",
    ],
  },
  {
    id: "workflow-automation",
    number: "08",
    title: "Intelligent Workflow Automation",
    summary: "Combine deterministic rules with selective AI intelligence and human oversight.",
    capabilities: [
      "Configurable automation rules",
      "Scheduled execution",
      "Human approval gates",
      "Audit logs & history",
    ],
  },
];

export interface BusinessOutcome {
  id: string;
  title: string;
  description: string;
  iconName:
    | "Repeat2"
    | "Eye"
    | "Radar"
    | "SlidersHorizontal"
    | "FileSpreadsheet"
    | "ShieldCheck"
    | "Compass";
}

export const BUSINESS_OUTCOMES: BusinessOutcome[] = [
  {
    id: "reduce-repetitive",
    title: "Reduce repetitive operational work",
    description:
      "Streamline recurring campaign checks, formatting, and routine hygiene tasks so teams stay focused.",
    iconName: "Repeat2",
  },
  {
    id: "cross-account-visibility",
    title: "Improve visibility across client accounts",
    description:
      "View pacing, status, and priority alerts across multiple clients from one organized interface.",
    iconName: "Eye",
  },
  {
    id: "earlier-opportunities",
    title: "Identify opportunities earlier",
    description:
      "Surface spend anomalies, underperforming segments, and optimization ideas before reporting day.",
    iconName: "Radar",
  },
  {
    id: "streamline-campaigns",
    title: "Streamline campaign management",
    description:
      "Standardize workflows for reviewing search terms, adjusting structures, and validating changes.",
    iconName: "SlidersHorizontal",
  },
  {
    id: "simplify-reporting",
    title: "Simplify recurring reports",
    description:
      "Bring key channel metrics and concise narrative context together without repetitive spreadsheet assembly.",
    iconName: "FileSpreadsheet",
  },
  {
    id: "operational-consistency",
    title: "Maintain operational consistency",
    description:
      "Encode agency best practices into repeatable workflows, rules, and structured approval steps.",
    iconName: "ShieldCheck",
  },
  {
    id: "more-strategy",
    title: "Give professionals more time for strategy",
    description:
      "Shift team energy away from manual coordination and toward creative direction and client outcomes.",
    iconName: "Compass",
  },
];

export interface AgencyScenario {
  id: string;
  title: string;
  role: string;
  challenge: string;
  workflow: string[];
  outcome: string;
}

export const AGENCY_SCENARIOS: AgencyScenario[] = [
  {
    id: "multi-client-google",
    title: "Managing multiple Google Ads client accounts",
    role: "Performance Marketing Manager",
    challenge:
      "Jumping between separate accounts to check budget pacing, disapproved ads, and weekly search-term drift eats up Monday mornings.",
    workflow: [
      "Open unified agency overview to spot flagged accounts",
      "Filter by budget variance and recent conversion shifts",
      "Review prioritized recommendations side by side",
    ],
    outcome: "Consistent weekly triage without manual tab switching.",
  },
  {
    id: "budget-pacing",
    title: "Identifying a budget pacing issue early",
    role: "Paid Media Specialist",
    challenge:
      "A seasonal campaign accelerates spend faster than planned mid-month, risking budget exhaustion before peak conversion days.",
    workflow: [
      "Anomaly rule flags pacing deviation against monthly target",
      "Platform drafts a budget reallocation recommendation with context",
      "Specialist reviews guardrails and approves or dismisses the change",
    ],
    outcome: "Earlier intervention with full human oversight.",
  },
  {
    id: "recurring-report",
    title: "Preparing a recurring client report",
    role: "Client Account Manager",
    challenge:
      "Exporting CSVs from multiple platforms and rewriting the same summary notes every month slows down client reviews.",
    workflow: [
      "Pull consolidated KPI snapshot for the selected reporting period",
      "Review drafted performance summary against actual campaign notes",
      "Share clean, structured insights focused on next-step decisions",
    ],
    outcome: "Clearer client conversations with less manual compilation.",
  },
  {
    id: "approval-queue",
    title: "Reviewing an AI-generated recommendation",
    role: "Agency Founder / Lead",
    challenge:
      "Teams want faster optimization ideas without allowing opaque software to modify live client budgets unchecked.",
    workflow: [
      "System presents proposed negative keyword or bid adjustment",
      "Displays rationale, affected campaigns, and rule checks passed",
      "Lead approves, modifies, or rejects with action logged automatically",
    ],
    outcome: "Responsible automation backed by transparent auditability.",
  },
];
