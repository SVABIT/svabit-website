import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  FileText,
  Layers,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
  Workflow,
} from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { Badge } from "@/components/ui/Badge";

const CAPABILITIES = [
  {
    id: "paid-ads",
    badge: "Initial Research Direction",
    title: "Paid Advertising Automation",
    description:
      "Bring campaign health, budget pacing, search term reviews, and optimization proposals into one organized workflow built for multi-account PPC teams.",
    points: [
      "Campaign performance & status overview",
      "Budget pacing variance tracking",
      "Search term & negative keyword suggestions",
      "Human-approved bid & cap recommendations",
    ],
    href: "/platform/paid-advertising",
    icon: TrendingUp,
    preview: (
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-foreground">Budget Pacing Snapshot (Illustrative)</span>
          <Badge tone="warning">1 Flagged</Badge>
        </div>
        {[
          { name: "Search — Core Outerwear", pace: 95, status: "On Track" },
          { name: "Shopping — Seasonal", pace: 109, status: "Watch Pace" },
          { name: "Meta — Retargeting", pace: 92, status: "On Track" },
        ].map((row) => (
          <div key={row.name} className="rounded-lg border border-border bg-background/70 p-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-foreground">{row.name}</span>
              <span
                className={
                  row.pace > 102 ? "font-semibold text-warning" : "font-medium text-success"
                }
              >
                {row.pace}% · {row.status}
              </span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-surface-elevated">
              <div
                className="h-full rounded-full"
                style={{
                  width: `${Math.min(100, row.pace)}%`,
                  backgroundColor: row.pace > 102 ? "var(--warning)" : "var(--accent)",
                }}
              />
            </div>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "multi-client",
    badge: "Agency Foundation",
    title: "Multi-Client Management",
    description:
      "Replace scattered folders and tabs with structured client workspaces holding brand guidelines, targets, creative notes, and role-based permissions.",
    points: [
      "Fast client account switcher",
      "Client-specific KPIs and budget context",
      "Account health & status indicators",
      "Clear team ownership & roles",
    ],
    href: "/solutions/agencies",
    icon: Users,
    preview: (
      <div className="space-y-2.5">
        <div className="flex items-center justify-between text-xs pb-1">
          <span className="font-semibold text-foreground">Agency Workspace Switcher</span>
          <span className="text-foreground-muted">3 sample accounts</span>
        </div>
        {[
          { name: "Northstar Apparel Co.", role: "Team A · E-Com", status: "Watch Pacing", tone: "warning" as const },
          { name: "Meridian Cloud Systems", role: "Team B · B2B", status: "Healthy", tone: "success" as const },
          { name: "Harbor Dental Group", role: "Local Team", status: "Review Queue", tone: "info" as const },
        ].map((client) => (
          <div
            key={client.name}
            className="flex items-center justify-between rounded-lg border border-border bg-background/70 px-3.5 py-3"
          >
            <div>
              <div className="text-sm font-medium text-foreground">{client.name}</div>
              <div className="text-[11px] text-foreground-muted">{client.role}</div>
            </div>
            <Badge tone={client.tone}>{client.status}</Badge>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "workflow-automation",
    badge: "Rules + AI",
    title: "Intelligent Workflow Automation",
    description:
      "Combine predictable rule triggers with selective AI reasoning, inserting explicit human approval gates before any sensitive account action.",
    points: [
      "Configurable trigger & condition nodes",
      "Mandatory approval steps for budget actions",
      "Scheduled hygiene workflows",
      "Traceable execution history logs",
    ],
    href: "/platform/automation",
    icon: Workflow,
    preview: (
      <div className="space-y-2">
        {[
          { step: "Trigger", label: "Search term spend > $75, 0 conv (14d)", icon: Layers },
          { step: "Condition", label: "Verify no active exact-match overlap", icon: ShieldCheck },
          { step: "Proposal", label: "Draft negative keyword exclusion list", icon: Sparkles },
          { step: "Approval Gate", label: "Awaiting human reviewer confirmation", icon: CheckCircle2 },
        ].map((node, i) => {
          const Icon = node.icon;
          return (
            <div key={node.step} className="relative">
              <div className="flex items-center gap-3 rounded-lg border border-border bg-background/70 px-3.5 py-2.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-accent-subtle text-accent">
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-accent">
                    {node.step}
                  </div>
                  <div className="truncate text-xs font-medium text-foreground">{node.label}</div>
                </div>
              </div>
              {i < 3 && (
                <div
                  aria-hidden="true"
                  className="mx-auto h-2 w-px bg-accent/40"
                />
              )}
            </div>
          );
        })}
      </div>
    ),
  },
  {
    id: "analytics",
    badge: "Unified Insights",
    title: "Unified Marketing Analytics & Reporting",
    description:
      "Consolidate spend, conversions, CPA, and ROAS across channels into clean client-ready views with concise, reviewable narrative summaries.",
    points: [
      "Cross-channel spend & conversion trends",
      "CPA & ROAS tracking vs. targets",
      "AI-assisted summary drafts for review",
      "Structured, export-ready client reports",
    ],
    href: "/platform/analytics",
    icon: BarChart3,
    preview: (
      <div className="space-y-3">
        <div className="grid grid-cols-3 gap-2.5">
          {[
            { label: "Spend", value: "$46.2k", delta: "+2.8%" },
            { label: "Conversions", value: "1,318", delta: "+11.4%" },
            { label: "ROAS", value: "4.06x", delta: "+0.41x" },
          ].map((k) => (
            <div key={k.label} className="rounded-lg border border-border bg-background/70 p-3">
              <div className="text-[11px] text-foreground-muted">{k.label}</div>
              <div className="mt-1 font-display text-base font-bold text-foreground">{k.value}</div>
              <div className="text-[11px] font-medium text-success">{k.delta}</div>
            </div>
          ))}
        </div>
        <div className="flex items-start gap-2.5 rounded-lg border border-border bg-background/70 p-3">
          <FileText className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
          <p className="text-xs leading-relaxed text-foreground-muted">
            <span className="font-semibold text-foreground">Draft Summary:</span> Search led
            overall efficiency while seasonal shopping paced ahead of target.
          </p>
        </div>
      </div>
    ),
  },
];

export function PlatformCapabilities() {
  return (
    <section className="border-b border-border/70 bg-background-secondary/40 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">
            Envisioned Capabilities
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Build smarter marketing operations.
          </h2>
          <p className="mt-4 text-base text-foreground-muted">
            The concepts below illustrate SVABIT&apos;s intended platform direction rather than
            currently deployed production functionality.
          </p>
        </Reveal>

        <div className="mt-16 space-y-12 lg:space-y-16">
          {CAPABILITIES.map((cap, idx) => {
            const Icon = cap.icon;
            const reversed = idx % 2 === 1;
            return (
              <Reveal key={cap.id}>
                <div className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-border bg-surface p-6 sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-10">
                  <div className={reversed ? "lg:col-span-6 lg:order-2" : "lg:col-span-6"}>
                    <Badge tone="accent">{cap.badge}</Badge>
                    <h3 className="mt-4 flex items-center gap-2.5 font-display text-2xl font-bold text-foreground sm:text-3xl">
                      <Icon className="h-6 w-6 text-accent shrink-0" aria-hidden="true" />
                      {cap.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-foreground-muted sm:text-base">
                      {cap.description}
                    </p>
                    <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {cap.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2 text-xs text-foreground">
                          <CheckCircle2
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent"
                            aria-hidden="true"
                          />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={cap.href}
                      className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
                    >
                      Learn more about {cap.title}
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>

                  <div
                    className={
                      reversed
                        ? "lg:col-span-6 lg:order-1 rounded-xl border border-border bg-background-secondary/60 p-4 sm:p-5"
                        : "lg:col-span-6 rounded-xl border border-border bg-background-secondary/60 p-4 sm:p-5"
                    }
                  >
                    {cap.preview}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
