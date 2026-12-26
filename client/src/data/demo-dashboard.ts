export type DateRangeKey = "7d" | "30d" | "90d";

export type DashboardTabId =
  | "overview"
  | "clients"
  | "campaigns"
  | "automation"
  | "analytics"
  | "reports"
  | "approvals";

export interface PerformancePoint {
  label: string;
  spend: number;
  conversions: number;
  roas: number;
  cpa: number;
}

export interface ChannelSplit {
  channel: string;
  spend: number;
  share: number;
  conversions: number;
  roas: number;
}

export interface CampaignRow {
  id: string;
  name: string;
  channel: "Google Ads" | "Meta Ads" | "LinkedIn Ads";
  status: "Active" | "Monitoring" | "Needs Review";
  spend: number;
  budget: number;
  conversions: number;
  ctr: number;
  cpa: number;
  roas: number;
}

export interface RecommendationItem {
  id: string;
  title: string;
  category: "Budget Pacing" | "Search Terms" | "Creative Refresh" | "Bid Strategy";
  priority: "High" | "Medium" | "Low";
  rationale: string;
  proposedAction: string;
  guardrailCheck: string;
  impactNote: string;
  channel: string;
}

export interface ClientDemoProfile {
  id: string;
  name: string;
  industry: string;
  status: "Healthy" | "Watch Pacing" | "Review Queue";
  monthlyBudget: number;
  activeCampaigns: number;
  owner: string;
  ranges: Record<
    DateRangeKey,
    {
      kpis: {
        spend: number;
        conversions: number;
        ctr: number;
        cpa: number;
        roas: number;
      };
      deltas: {
        spend: string;
        conversions: string;
        ctr: string;
        cpa: string;
        roas: string;
      };
      series: PerformancePoint[];
    }
  >;
  channels: ChannelSplit[];
  campaigns: CampaignRow[];
  recommendations: RecommendationItem[];
  automationRules: {
    id: string;
    name: string;
    trigger: string;
    action: string;
    mode: "Approval Required" | "Alert Only";
    status: "Enabled" | "Draft";
  }[];
  activityFeed: {
    id: string;
    time: string;
    actor: string;
    detail: string;
    kind: "info" | "warning" | "success";
  }[];
}

export const DEMO_CLIENTS: ClientDemoProfile[] = [
  {
    id: "northstar-retail",
    name: "Northstar Apparel Co.",
    industry: "E-Commerce (Illustrative)",
    status: "Watch Pacing",
    monthlyBudget: 48000,
    activeCampaigns: 12,
    owner: "Paid Media Team A",
    ranges: {
      "7d": {
        kpis: { spend: 11840, conversions: 342, ctr: 2.84, cpa: 34.62, roas: 4.18 },
        deltas: {
          spend: "+4.2%",
          conversions: "+8.9%",
          ctr: "+0.21%",
          cpa: "-4.3%",
          roas: "+0.32x",
        },
        series: [
          { label: "Mon", spend: 1580, conversions: 42, roas: 3.9, cpa: 37.6 },
          { label: "Tue", spend: 1620, conversions: 48, roas: 4.1, cpa: 33.8 },
          { label: "Wed", spend: 1710, conversions: 51, roas: 4.3, cpa: 33.5 },
          { label: "Thu", spend: 1680, conversions: 49, roas: 4.2, cpa: 34.3 },
          { label: "Fri", spend: 1850, conversions: 56, roas: 4.4, cpa: 33.0 },
          { label: "Sat", spend: 1760, conversions: 50, roas: 4.1, cpa: 35.2 },
          { label: "Sun", spend: 1640, conversions: 46, roas: 4.2, cpa: 35.6 },
        ],
      },
      "30d": {
        kpis: { spend: 46200, conversions: 1318, ctr: 2.71, cpa: 35.05, roas: 4.06 },
        deltas: {
          spend: "+2.8%",
          conversions: "+11.4%",
          ctr: "+0.18%",
          cpa: "-6.1%",
          roas: "+0.41x",
        },
        series: [
          { label: "W1", spend: 10900, conversions: 298, roas: 3.82, cpa: 36.6 },
          { label: "W2", spend: 11420, conversions: 326, roas: 4.01, cpa: 35.0 },
          { label: "W3", spend: 12040, conversions: 352, roas: 4.14, cpa: 34.2 },
          { label: "W4", spend: 11840, conversions: 342, roas: 4.18, cpa: 34.6 },
        ],
      },
      "90d": {
        kpis: { spend: 134500, conversions: 3690, ctr: 2.58, cpa: 36.45, roas: 3.92 },
        deltas: {
          spend: "+6.5%",
          conversions: "+14.2%",
          ctr: "+0.29%",
          cpa: "-5.4%",
          roas: "+0.48x",
        },
        series: [
          { label: "Month 1", spend: 42100, conversions: 1120, roas: 3.68, cpa: 37.6 },
          { label: "Month 2", spend: 46200, conversions: 1252, roas: 3.94, cpa: 36.9 },
          { label: "Month 3", spend: 46200, conversions: 1318, roas: 4.06, cpa: 35.1 },
        ],
      },
    },
    channels: [
      { channel: "Google Ads", spend: 28600, share: 62, conversions: 864, roas: 4.35 },
      { channel: "Meta Ads", spend: 17600, share: 38, conversions: 454, roas: 3.59 },
    ],
    campaigns: [
      {
        id: "nr-1",
        name: "Search — Core Outerwear",
        channel: "Google Ads",
        status: "Active",
        spend: 14200,
        budget: 15000,
        conversions: 468,
        ctr: 4.12,
        cpa: 30.34,
        roas: 4.82,
      },
      {
        id: "nr-2",
        name: "Shopping — Seasonal Collection",
        channel: "Google Ads",
        status: "Monitoring",
        spend: 10900,
        budget: 10000,
        conversions: 312,
        ctr: 1.96,
        cpa: 34.94,
        roas: 4.05,
      },
      {
        id: "nr-3",
        name: "Meta — Prospecting Lookalikes",
        channel: "Meta Ads",
        status: "Needs Review",
        spend: 11400,
        budget: 12000,
        conversions: 248,
        ctr: 1.48,
        cpa: 45.97,
        roas: 2.94,
      },
      {
        id: "nr-4",
        name: "Meta — Dynamic Retargeting",
        channel: "Meta Ads",
        status: "Active",
        spend: 6200,
        budget: 6500,
        conversions: 206,
        ctr: 3.12,
        cpa: 30.1,
        roas: 4.78,
      },
    ],
    recommendations: [
      {
        id: "rec-nr-1",
        title: "Add 14 non-converting search terms as negatives",
        category: "Search Terms",
        priority: "High",
        rationale:
          "Broad queries related to DIY repairs and wholesale bulk lots spent $420 with 0 recorded conversions over the past 14 days.",
        proposedAction: "Add 14 exact-match negative keywords to 'Search — Core Outerwear'.",
        guardrailCheck: "Passed: No active converting keywords overlap with proposed exclusions.",
        impactNote: "Reduces wasted query spend and tightens intent match.",
        channel: "Google Ads",
      },
      {
        id: "rec-nr-2",
        title: "Rebalance seasonal shopping daily cap",
        category: "Budget Pacing",
        priority: "High",
        rationale:
          "'Shopping — Seasonal Collection' is pacing 9% ahead of its monthly allocation with 6 days remaining.",
        proposedAction: "Temporarily lower daily budget cap from $360 to $310.",
        guardrailCheck: "Passed: Within client's ±15% automated pacing band.",
        impactNote: "Helps avoid premature budget exhaustion before month-end.",
        channel: "Google Ads",
      },
      {
        id: "rec-nr-3",
        title: "Refresh prospecting creative rotation",
        category: "Creative Refresh",
        priority: "Medium",
        rationale:
          "CTR on 'Meta — Prospecting Lookalikes' declined 19% week-over-week alongside rising ad frequency.",
        proposedAction: "Queue 3 prepared static variations into draft review.",
        guardrailCheck: "Passed: Matches saved brand visual checklist.",
        impactNote: "Addresses creative fatigue before CPA climbs further.",
        channel: "Meta Ads",
      },
    ],
    automationRules: [
      {
        id: "rule-1",
        name: "Monthly Pacing Guardrail (±10%)",
        trigger: "Projected spend deviates >10% from monthly plan",
        action: "Flag account and draft daily cap recommendation",
        mode: "Approval Required",
        status: "Enabled",
      },
      {
        id: "rule-2",
        name: "Zero-Conversion Query Sweep",
        trigger: "Search term spend > $75 with 0 conversions in 14d",
        action: "Queue negative keyword suggestion for review",
        mode: "Approval Required",
        status: "Enabled",
      },
      {
        id: "rule-3",
        name: "Conversion Tracking Drop Alert",
        trigger: "Account conversions drop >60% vs. 7d rolling average",
        action: "Notify account owner immediately",
        mode: "Alert Only",
        status: "Enabled",
      },
    ],
    activityFeed: [
      {
        id: "act-1",
        time: "18m ago",
        actor: "Pacing Rule",
        detail: "Flagged 'Shopping — Seasonal Collection' at 109% target pace.",
        kind: "warning",
      },
      {
        id: "act-2",
        time: "2h ago",
        actor: "Recommendation Engine",
        detail: "Prepared 14 negative keyword candidates for human review.",
        kind: "info",
      },
      {
        id: "act-3",
        time: "Yesterday",
        actor: "Team Reviewer",
        detail: "Approved weekly performance summary draft for client review.",
        kind: "success",
      },
    ],
  },
  {
    id: "meridian-b2b",
    name: "Meridian Cloud Systems",
    industry: "B2B SaaS (Illustrative)",
    status: "Healthy",
    monthlyBudget: 32000,
    activeCampaigns: 8,
    owner: "Performance Team B",
    ranges: {
      "7d": {
        kpis: { spend: 7420, conversions: 94, ctr: 3.12, cpa: 78.94, roas: 3.45 },
        deltas: {
          spend: "+1.9%",
          conversions: "+6.2%",
          ctr: "+0.14%",
          cpa: "-3.8%",
          roas: "+0.22x",
        },
        series: [
          { label: "Mon", spend: 1120, conversions: 14, roas: 3.4, cpa: 80.0 },
          { label: "Tue", spend: 1210, conversions: 16, roas: 3.6, cpa: 75.6 },
          { label: "Wed", spend: 1180, conversions: 15, roas: 3.5, cpa: 78.7 },
          { label: "Thu", spend: 1240, conversions: 17, roas: 3.7, cpa: 72.9 },
          { label: "Fri", spend: 1090, conversions: 14, roas: 3.3, cpa: 77.9 },
          { label: "Sat", spend: 780, conversions: 9, roas: 3.1, cpa: 86.7 },
          { label: "Sun", spend: 800, conversions: 9, roas: 3.2, cpa: 88.9 },
        ],
      },
      "30d": {
        kpis: { spend: 30850, conversions: 382, ctr: 2.98, cpa: 80.76, roas: 3.38 },
        deltas: {
          spend: "+3.4%",
          conversions: "+9.1%",
          ctr: "+0.22%",
          cpa: "-5.1%",
          roas: "+0.29x",
        },
        series: [
          { label: "W1", spend: 7600, conversions: 91, roas: 3.22, cpa: 83.5 },
          { label: "W2", spend: 7810, conversions: 96, roas: 3.34, cpa: 81.4 },
          { label: "W3", spend: 8020, conversions: 101, roas: 3.48, cpa: 79.4 },
          { label: "W4", spend: 7420, conversions: 94, roas: 3.45, cpa: 78.9 },
        ],
      },
      "90d": {
        kpis: { spend: 91400, conversions: 1094, ctr: 2.86, cpa: 83.55, roas: 3.21 },
        deltas: {
          spend: "+5.0%",
          conversions: "+12.8%",
          ctr: "+0.31%",
          cpa: "-6.7%",
          roas: "+0.44x",
        },
        series: [
          { label: "Month 1", spend: 29400, conversions: 336, roas: 3.04, cpa: 87.5 },
          { label: "Month 2", spend: 31150, conversions: 376, roas: 3.22, cpa: 82.8 },
          { label: "Month 3", spend: 30850, conversions: 382, roas: 3.38, cpa: 80.8 },
        ],
      },
    },
    channels: [
      { channel: "Google Ads", spend: 19200, share: 62, conversions: 248, roas: 3.72 },
      { channel: "LinkedIn Ads", spend: 11650, share: 38, conversions: 134, roas: 2.84 },
    ],
    campaigns: [
      {
        id: "mb-1",
        name: "Search — Enterprise Workflow Intent",
        channel: "Google Ads",
        status: "Active",
        spend: 12800,
        budget: 13000,
        conversions: 178,
        ctr: 3.84,
        cpa: 71.91,
        roas: 3.96,
      },
      {
        id: "mb-2",
        name: "Search — Competitor Comparisons",
        channel: "Google Ads",
        status: "Active",
        spend: 6400,
        budget: 7000,
        conversions: 70,
        ctr: 2.41,
        cpa: 91.43,
        roas: 3.14,
      },
      {
        id: "mb-3",
        name: "LinkedIn — Ops Leaders Retargeting",
        channel: "LinkedIn Ads",
        status: "Active",
        spend: 7250,
        budget: 7500,
        conversions: 92,
        ctr: 1.62,
        cpa: 78.8,
        roas: 3.02,
      },
      {
        id: "mb-4",
        name: "LinkedIn — Cold Guide Promotion",
        channel: "LinkedIn Ads",
        status: "Monitoring",
        spend: 4400,
        budget: 4500,
        conversions: 42,
        ctr: 0.94,
        cpa: 104.76,
        roas: 2.48,
      },
    ],
    recommendations: [
      {
        id: "rec-mb-1",
        title: "Shift $600 from weekend delivery to weekdays",
        category: "Bid Strategy",
        priority: "Medium",
        rationale:
          "Weekday B2B demo conversions show 19% lower CPA compared to Saturday–Sunday traffic.",
        proposedAction: "Apply weekday ad-schedule bid adjustment modifier (+10% Tue–Thu, -20% Sat–Sun).",
        guardrailCheck: "Passed: Total weekly budget remains unchanged.",
        impactNote: "Concentrates spend during peak buying hours.",
        channel: "Google Ads",
      },
      {
        id: "rec-mb-2",
        title: "Test concise headline variant for guide campaign",
        category: "Creative Refresh",
        priority: "Low",
        rationale:
          "Current cold promotion headline truncates on mobile feeds, slightly lowering scroll-stop rate.",
        proposedAction: "Prepare 2 shorter headline options for A/B review.",
        guardrailCheck: "Passed: Brand terminology verified.",
        impactNote: "Improves readability on smaller screens.",
        channel: "LinkedIn Ads",
      },
    ],
    automationRules: [
      {
        id: "rule-m1",
        name: "Weekend CPA Variance Check",
        trigger: "Weekend CPA exceeds weekday avg by >20%",
        action: "Suggest schedule rebalance for team approval",
        mode: "Approval Required",
        status: "Enabled",
      },
      {
        id: "rule-m2",
        name: "LinkedIn Frequency Watch",
        trigger: "Average audience frequency > 3.5 in 14d",
        action: "Flag creative set for refresh",
        mode: "Alert Only",
        status: "Draft",
      },
    ],
    activityFeed: [
      {
        id: "act-m1",
        time: "42m ago",
        actor: "Analytics Sync",
        detail: "Refreshed illustrative 30-day performance trend series.",
        kind: "info",
      },
      {
        id: "act-m2",
        time: "5h ago",
        actor: "Team Reviewer",
        detail: "Dismissed duplicate keyword alert on brand defense campaign.",
        kind: "success",
      },
    ],
  },
  {
    id: "harbor-health",
    name: "Harbor Dental Group",
    industry: "Multi-Location Services (Illustrative)",
    status: "Review Queue",
    monthlyBudget: 19500,
    activeCampaigns: 15,
    owner: "Local Growth Team",
    ranges: {
      "7d": {
        kpis: { spend: 4680, conversions: 162, ctr: 3.64, cpa: 28.89, roas: 4.55 },
        deltas: {
          spend: "+0.9%",
          conversions: "+5.4%",
          ctr: "+0.11%",
          cpa: "-4.1%",
          roas: "+0.28x",
        },
        series: [
          { label: "Mon", spend: 710, conversions: 26, roas: 4.7, cpa: 27.3 },
          { label: "Tue", spend: 690, conversions: 24, roas: 4.5, cpa: 28.8 },
          { label: "Wed", spend: 720, conversions: 27, roas: 4.8, cpa: 26.7 },
          { label: "Thu", spend: 680, conversions: 23, roas: 4.4, cpa: 29.6 },
          { label: "Fri", spend: 700, conversions: 24, roas: 4.5, cpa: 29.2 },
          { label: "Sat", spend: 620, conversions: 21, roas: 4.6, cpa: 29.5 },
          { label: "Sun", spend: 560, conversions: 17, roas: 4.2, cpa: 32.9 },
        ],
      },
      "30d": {
        kpis: { spend: 18940, conversions: 648, ctr: 3.52, cpa: 29.23, roas: 4.42 },
        deltas: {
          spend: "+1.6%",
          conversions: "+7.8%",
          ctr: "+0.15%",
          cpa: "-5.7%",
          roas: "+0.34x",
        },
        series: [
          { label: "W1", spend: 4720, conversions: 158, roas: 4.28, cpa: 29.9 },
          { label: "W2", spend: 4810, conversions: 164, roas: 4.39, cpa: 29.3 },
          { label: "W3", spend: 4730, conversions: 164, roas: 4.46, cpa: 28.8 },
          { label: "W4", spend: 4680, conversions: 162, roas: 4.55, cpa: 28.9 },
        ],
      },
      "90d": {
        kpis: { spend: 55800, conversions: 1840, ctr: 3.38, cpa: 30.33, roas: 4.25 },
        deltas: {
          spend: "+3.1%",
          conversions: "+10.6%",
          ctr: "+0.22%",
          cpa: "-6.4%",
          roas: "+0.41x",
        },
        series: [
          { label: "Month 1", spend: 18100, conversions: 576, roas: 4.02, cpa: 31.4 },
          { label: "Month 2", spend: 18760, conversions: 616, roas: 4.31, cpa: 30.5 },
          { label: "Month 3", spend: 18940, conversions: 648, roas: 4.42, cpa: 29.2 },
        ],
      },
    },
    channels: [
      { channel: "Google Ads", spend: 14140, share: 75, conversions: 502, roas: 4.68 },
      { channel: "Meta Ads", spend: 4800, share: 25, conversions: 146, roas: 3.54 },
    ],
    campaigns: [
      {
        id: "hd-1",
        name: "Local Search — Downtown Locations",
        channel: "Google Ads",
        status: "Active",
        spend: 8140,
        budget: 8200,
        conversions: 304,
        ctr: 4.45,
        cpa: 26.78,
        roas: 4.91,
      },
      {
        id: "hd-2",
        name: "Local Search — Suburban Clinics",
        channel: "Google Ads",
        status: "Active",
        spend: 6000,
        budget: 6300,
        conversions: 198,
        ctr: 3.61,
        cpa: 30.3,
        roas: 4.36,
      },
      {
        id: "hd-3",
        name: "Meta — New Patient Offers",
        channel: "Meta Ads",
        status: "Needs Review",
        spend: 4800,
        budget: 5000,
        conversions: 146,
        ctr: 2.18,
        cpa: 32.88,
        roas: 3.54,
      },
    ],
    recommendations: [
      {
        id: "rec-hd-1",
        title: "Pause out-of-radius city modifier queries",
        category: "Search Terms",
        priority: "High",
        rationale:
          "3 location-ad-group campaigns matched searches from neighboring cities outside clinic service areas.",
        proposedAction: "Apply shared negative location modifier list across 3 local campaigns.",
        guardrailCheck: "Passed: Verified clinic service radius boundaries.",
        impactNote: "Keeps local spend focused on reachable patient zip codes.",
        channel: "Google Ads",
      },
    ],
    automationRules: [
      {
        id: "rule-h1",
        name: "Geo-Radius Mismatch Guard",
        trigger: "Out-of-area search term impressions > 150",
        action: "Suggest negative city exclusion",
        mode: "Approval Required",
        status: "Enabled",
      },
    ],
    activityFeed: [
      {
        id: "act-h1",
        time: "1h ago",
        actor: "Geo Guard",
        detail: "Queued out-of-radius modifier review for 3 local clinics.",
        kind: "warning",
      },
    ],
  },
];
