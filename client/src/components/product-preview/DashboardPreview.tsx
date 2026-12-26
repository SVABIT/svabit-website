"use client";

import React, { useMemo, useState } from "react";
import {
  Activity,
  BarChart3,
  Check,
  CheckSquare,
  ChevronDown,
  ChevronUp,
  FileText,
  LayoutDashboard,
  Megaphone,
  ShieldCheck,
  Sparkles,
  Users,
  Workflow,
  X,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  DEMO_CLIENTS,
  DashboardTabId,
  DateRangeKey,
  RecommendationItem,
} from "@/data/demo-dashboard";
import { PRODUCT_CONFIG } from "@/config/product";
import { Badge } from "@/components/ui/Badge";
import { cn, formatCurrency, formatNumber, formatPercent } from "@/lib/utils/cn";

const SIDEBAR_ITEMS: {
  id: DashboardTabId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "clients", label: "Clients", icon: Users },
  { id: "campaigns", label: "Campaigns", icon: Megaphone },
  { id: "automation", label: "Automation", icon: Workflow },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "reports", label: "Reports", icon: FileText },
  { id: "approvals", label: "Approvals", icon: CheckSquare },
];

export function DashboardPreview() {
  const [selectedClientId, setSelectedClientId] = useState(DEMO_CLIENTS[0].id);
  const [dateRange, setDateRange] = useState<DateRangeKey>("30d");
  const [activeTab, setActiveTab] = useState<DashboardTabId>("overview");
  const [expandedRecId, setExpandedRecId] = useState<string | null>(
    DEMO_CLIENTS[0].recommendations[0]?.id ?? null
  );
  const [decisions, setDecisions] = useState<Record<string, "approved" | "dismissed">>({});
  const [localEvents, setLocalEvents] = useState<
    { id: string; time: string; actor: string; detail: string; kind: "success" | "info" }[]
  >([]);

  const client = useMemo(
    () => DEMO_CLIENTS.find((c) => c.id === selectedClientId) ?? DEMO_CLIENTS[0],
    [selectedClientId]
  );

  const rangeData = client.ranges[dateRange];

  const handleRecDecision = (rec: RecommendationItem, decision: "approved" | "dismissed") => {
    setDecisions((prev) => ({ ...prev, [rec.id]: decision }));
    setLocalEvents((prev) => [
      {
        id: `${rec.id}-${Date.now()}`,
        time: "Just now",
        actor: "You (Demo)",
        detail: `${decision === "approved" ? "Approved" : "Dismissed"} simulated action: "${rec.title}".`,
        kind: decision === "approved" ? "success" : "info",
      },
      ...prev.slice(0, 5),
    ]);
  };

  const pendingCount = client.recommendations.filter((r) => !decisions[r.id]).length;
  const combinedActivity = [...localEvents, ...client.activityFeed];

  return (
    <div className="rounded-2xl border border-border bg-surface shadow-2xl overflow-hidden">
      {/* Top chrome header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-background-secondary px-4 py-3 sm:px-5">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-border" />
            <span className="h-2.5 w-2.5 rounded-full bg-border" />
            <span className="h-2.5 w-2.5 rounded-full bg-accent" />
          </div>
          <span className="text-xs font-semibold text-foreground">
            {PRODUCT_CONFIG.shortName} Workspace
          </span>
        </div>

        <Badge tone="accent">{PRODUCT_CONFIG.demoDisclaimer}</Badge>
      </div>

      {/* Main layout: Sidebar + Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Sidebar */}
        <aside className="border-b border-border bg-background-secondary/50 p-3 lg:col-span-2 lg:border-b-0 lg:border-r lg:p-3.5">
          <div className="flex gap-1 overflow-x-auto lg:flex-col lg:overflow-visible">
            {SIDEBAR_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={cn(
                    "inline-flex shrink-0 items-center justify-between gap-2 rounded-lg px-3 py-2 text-xs font-medium transition-colors cursor-pointer lg:w-full",
                    isActive
                      ? "bg-accent text-accent-foreground font-semibold"
                      : "text-foreground-muted hover:bg-surface hover:text-foreground"
                  )}
                >
                  <span className="flex items-center gap-2">
                    <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{item.label}</span>
                  </span>
                  {item.id === "approvals" && pendingCount > 0 && (
                    <span
                      className={cn(
                        "rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-none",
                        isActive
                          ? "bg-accent-foreground/20 text-accent-foreground"
                          : "bg-accent-subtle text-accent"
                      )}
                    >
                      {pendingCount}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </aside>

        {/* Workspace main panel */}
        <div className="p-4 sm:p-6 lg:col-span-10 space-y-6 bg-background/40">
          {/* Controls bar */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-4">
            <div className="flex flex-wrap items-center gap-3">
              <div>
                <label htmlFor="demo-client-select" className="sr-only">
                  Select sample client
                </label>
                <select
                  id="demo-client-select"
                  value={selectedClientId}
                  onChange={(e) => {
                    setSelectedClientId(e.target.value);
                    const nextClient = DEMO_CLIENTS.find((c) => c.id === e.target.value);
                    setExpandedRecId(nextClient?.recommendations[0]?.id ?? null);
                  }}
                  className="h-9 rounded-lg border border-border bg-surface px-3 text-sm font-medium text-foreground"
                >
                  {DEMO_CLIENTS.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <Badge
                tone={
                  client.status === "Healthy"
                    ? "success"
                    : client.status === "Watch Pacing"
                    ? "warning"
                    : "info"
                }
              >
                {client.status}
              </Badge>
              <span className="text-xs text-foreground-muted hidden sm:inline">
                {client.industry}
              </span>
            </div>

            <div className="inline-flex rounded-lg border border-border bg-surface p-0.5 self-start">
              {(["7d", "30d", "90d"] as DateRangeKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setDateRange(key)}
                  className={cn(
                    "rounded-md px-3 py-1 text-xs font-medium transition-colors cursor-pointer",
                    dateRange === key
                      ? "bg-accent text-accent-foreground font-semibold"
                      : "text-foreground-muted hover:text-foreground"
                  )}
                >
                  Last {key}
                </button>
              ))}
            </div>
          </div>

          {/* KPI Strip */}
          {(activeTab === "overview" || activeTab === "analytics") && (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {[
                { label: "Ad Spend", value: formatCurrency(rangeData.kpis.spend), delta: rangeData.deltas.spend, positive: true },
                { label: "Conversions", value: formatNumber(rangeData.kpis.conversions), delta: rangeData.deltas.conversions, positive: true },
                { label: "CTR", value: formatPercent(rangeData.kpis.ctr), delta: rangeData.deltas.ctr, positive: true },
                { label: "CPA", value: formatCurrency(rangeData.kpis.cpa), delta: rangeData.deltas.cpa, positive: true },
                { label: "ROAS", value: `${rangeData.kpis.roas.toFixed(2)}x`, delta: rangeData.deltas.roas, positive: true },
              ].map((kpi) => (
                <div
                  key={kpi.label}
                  className="rounded-xl border border-border bg-surface p-3.5"
                >
                  <div className="text-[11px] font-medium text-foreground-muted">{kpi.label}</div>
                  <div className="mt-1 font-display text-lg sm:text-xl font-bold text-foreground">
                    {kpi.value}
                  </div>
                  <div className="mt-0.5 text-[11px] font-medium text-success">{kpi.delta} vs prior</div>
                </div>
              ))}
            </div>
          )}

          {/* OVERVIEW TAB */}
          {activeTab === "overview" && (
            <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
              {/* Trend Chart */}
              <div className="xl:col-span-7 rounded-xl border border-border bg-surface p-4">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">Performance Trend</h3>
                    <p className="text-xs text-foreground-muted">
                      Illustrative spend and conversions ({dateRange})
                    </p>
                  </div>
                </div>
                <div className="h-60 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={rangeData.series}>
                      <defs>
                        <linearGradient id="svabitSpendGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="var(--chart-primary)" stopOpacity={0.32} />
                          <stop offset="95%" stopColor="var(--chart-primary)" stopOpacity={0.02} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" />
                      <XAxis
                        dataKey="label"
                        stroke="var(--foreground-muted)"
                        fontSize={11}
                        tickLine={false}
                        axisLine={false}
                      />
                      <YAxis
                        stroke="var(--foreground-muted)"
                        fontSize={11}
                        tickLine={false}
                        axisLine={false}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "var(--surface-elevated)",
                          borderColor: "var(--border)",
                          borderRadius: "10px",
                          color: "var(--foreground)",
                          fontSize: "12px",
                        }}
                      />
                      <Area
                        type="monotone"
                        dataKey="spend"
                        name="Spend ($)"
                        stroke="var(--chart-primary)"
                        strokeWidth={2}
                        fill="url(#svabitSpendGrad)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Channel Split */}
              <div className="xl:col-span-5 rounded-xl border border-border bg-surface p-4 flex flex-col justify-between">
                <div>
                  <h3 className="text-sm font-semibold text-foreground">Channel Breakdown</h3>
                  <p className="text-xs text-foreground-muted">Share of illustrative spend</p>
                  <div className="mt-4 space-y-3">
                    {client.channels.map((ch) => (
                      <div key={ch.channel} className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-medium text-foreground">{ch.channel}</span>
                          <span className="text-foreground-muted">
                            {ch.share}% · {ch.roas.toFixed(2)}x ROAS
                          </span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-background-secondary">
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${ch.share}%`,
                              backgroundColor: "var(--chart-primary)",
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 border-t border-border pt-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
                    <Activity className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    Recent Activity
                  </div>
                  <ul className="mt-2.5 space-y-2">
                    {combinedActivity.slice(0, 3).map((ev) => (
                      <li key={ev.id} className="flex items-start justify-between gap-2 text-xs">
                        <span className="text-foreground-muted leading-snug">
                          <strong className="text-foreground">{ev.actor}:</strong> {ev.detail}
                        </span>
                        <span className="shrink-0 text-[10px] text-foreground-muted">{ev.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Recommendations quick panel */}
              <div className="xl:col-span-12 rounded-xl border border-border bg-surface p-4">
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-accent" aria-hidden="true" />
                    <h3 className="text-sm font-semibold text-foreground">
                      AI Recommendation &amp; Approval Queue
                    </h3>
                  </div>
                  <span className="text-xs text-foreground-muted">
                    {pendingCount} pending review
                  </span>
                </div>
                <div className="space-y-2.5">
                  {client.recommendations.map((rec) => {
                    const decision = decisions[rec.id];
                    const expanded = expandedRecId === rec.id;
                    return (
                      <div
                        key={rec.id}
                        className="rounded-xl border border-border bg-background/60 p-3.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge
                              tone={
                                rec.priority === "High"
                                  ? "warning"
                                  : rec.priority === "Medium"
                                  ? "info"
                                  : "neutral"
                              }
                            >
                              {rec.priority}
                            </Badge>
                            <span className="text-sm font-medium text-foreground">{rec.title}</span>
                            <span className="text-xs text-foreground-muted">· {rec.channel}</span>
                          </div>

                          <div className="flex items-center gap-2">
                            {decision ? (
                              <Badge tone={decision === "approved" ? "success" : "neutral"}>
                                {decision === "approved" ? "Simulated: Approved" : "Dismissed"}
                              </Badge>
                            ) : (
                              <>
                                <button
                                  type="button"
                                  onClick={() => handleRecDecision(rec, "approved")}
                                  className="inline-flex items-center gap-1 rounded-md bg-accent px-2.5 py-1 text-xs font-semibold text-accent-foreground hover:bg-accent-hover cursor-pointer"
                                >
                                  <Check className="h-3 w-3" aria-hidden="true" />
                                  Approve
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleRecDecision(rec, "dismissed")}
                                  className="inline-flex items-center gap-1 rounded-md border border-border bg-surface px-2.5 py-1 text-xs font-medium text-foreground-muted hover:text-foreground cursor-pointer"
                                >
                                  <X className="h-3 w-3" aria-hidden="true" />
                                  Dismiss
                                </button>
                              </>
                            )}
                            <button
                              type="button"
                              aria-label={expanded ? "Collapse details" : "Expand details"}
                              onClick={() => setExpandedRecId(expanded ? null : rec.id)}
                              className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-border bg-surface text-foreground-muted hover:text-foreground cursor-pointer"
                            >
                              {expanded ? (
                                <ChevronUp className="h-3.5 w-3.5" />
                              ) : (
                                <ChevronDown className="h-3.5 w-3.5" />
                              )}
                            </button>
                          </div>
                        </div>

                        {expanded && (
                          <div className="mt-3 grid grid-cols-1 gap-3 border-t border-border pt-3 text-xs sm:grid-cols-3">
                            <div>
                              <span className="font-semibold text-foreground">Rationale</span>
                              <p className="mt-0.5 text-foreground-muted leading-relaxed">
                                {rec.rationale}
                              </p>
                            </div>
                            <div>
                              <span className="font-semibold text-foreground">Proposed Action</span>
                              <p className="mt-0.5 text-foreground-muted leading-relaxed">
                                {rec.proposedAction}
                              </p>
                            </div>
                            <div>
                              <span className="font-semibold text-success flex items-center gap-1">
                                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                                Guardrail Validation
                              </span>
                              <p className="mt-0.5 text-foreground-muted leading-relaxed">
                                {rec.guardrailCheck}
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* CLIENTS TAB */}
          {activeTab === "clients" && (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {DEMO_CLIENTS.map((c) => {
                const isSelected = c.id === client.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      setSelectedClientId(c.id);
                      setActiveTab("overview");
                    }}
                    className={cn(
                      "rounded-xl border p-4 text-left transition-all cursor-pointer",
                      isSelected
                        ? "border-accent bg-accent-subtle/40"
                        : "border-border bg-surface hover:border-foreground-muted/40"
                    )}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="font-display text-base font-semibold text-foreground">
                        {c.name}
                      </div>
                      <Badge
                        tone={
                          c.status === "Healthy"
                            ? "success"
                            : c.status === "Watch Pacing"
                            ? "warning"
                            : "info"
                        }
                      >
                        {c.status}
                      </Badge>
                    </div>
                    <p className="mt-1 text-xs text-foreground-muted">{c.industry}</p>
                    <div className="mt-4 grid grid-cols-2 gap-2 border-t border-border pt-3 text-xs">
                      <div>
                        <span className="text-foreground-muted">Budget</span>
                        <div className="font-semibold text-foreground">
                          {formatCurrency(c.monthlyBudget)}
                        </div>
                      </div>
                      <div>
                        <span className="text-foreground-muted">Campaigns</span>
                        <div className="font-semibold text-foreground">{c.activeCampaigns}</div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {/* CAMPAIGNS TAB */}
          {activeTab === "campaigns" && (
            <div className="overflow-x-auto rounded-xl border border-border bg-surface">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-border bg-background-secondary/70 text-foreground-muted">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Campaign</th>
                    <th className="px-4 py-3 font-semibold">Channel</th>
                    <th className="px-4 py-3 font-semibold">Status</th>
                    <th className="px-4 py-3 font-semibold">Spend / Budget</th>
                    <th className="px-4 py-3 font-semibold">Conv.</th>
                    <th className="px-4 py-3 font-semibold">CPA</th>
                    <th className="px-4 py-3 font-semibold">ROAS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {client.campaigns.map((camp) => (
                    <tr key={camp.id} className="hover:bg-surface-elevated/50">
                      <td className="px-4 py-3 font-medium text-foreground">{camp.name}</td>
                      <td className="px-4 py-3 text-foreground-muted">{camp.channel}</td>
                      <td className="px-4 py-3">
                        <Badge
                          tone={
                            camp.status === "Active"
                              ? "success"
                              : camp.status === "Monitoring"
                              ? "info"
                              : "warning"
                          }
                        >
                          {camp.status}
                        </Badge>
                      </td>
                      <td className="px-4 py-3 text-foreground">
                        {formatCurrency(camp.spend)} / {formatCurrency(camp.budget)}
                      </td>
                      <td className="px-4 py-3 text-foreground">{camp.conversions}</td>
                      <td className="px-4 py-3 text-foreground">{formatCurrency(camp.cpa)}</td>
                      <td className="px-4 py-3 font-semibold text-accent">
                        {camp.roas.toFixed(2)}x
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* AUTOMATION TAB */}
          {activeTab === "automation" && (
            <div className="space-y-3">
              {client.automationRules.map((rule) => (
                <div
                  key={rule.id}
                  className="flex flex-col gap-3 rounded-xl border border-border bg-surface p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-semibold text-foreground">{rule.name}</h3>
                      <Badge tone={rule.status === "Enabled" ? "success" : "neutral"}>
                        {rule.status}
                      </Badge>
                    </div>
                    <p className="mt-1 text-xs text-foreground-muted">
                      <strong className="text-foreground">Trigger:</strong> {rule.trigger}
                    </p>
                    <p className="mt-0.5 text-xs text-foreground-muted">
                      <strong className="text-foreground">Action:</strong> {rule.action}
                    </p>
                  </div>
                  <Badge tone="accent">{rule.mode}</Badge>
                </div>
              ))}
            </div>
          )}

          {/* ANALYTICS TAB */}
          {activeTab === "analytics" && (
            <div className="rounded-xl border border-border bg-surface p-4">
              <h3 className="text-sm font-semibold text-foreground">
                Conversions Over Time (Illustrative)
              </h3>
              <p className="text-xs text-foreground-muted mb-4">
                Comparison view for {client.name} across the last {dateRange}
              </p>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={rangeData.series}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" />
                    <XAxis
                      dataKey="label"
                      stroke="var(--foreground-muted)"
                      fontSize={11}
                      tickLine={false}
                      axisLine={false}
                    />
                    <YAxis
                      stroke="var(--foreground-muted)"
                      fontSize={11}
                      tickLine={false}
                      axisLine={false}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "var(--surface-elevated)",
                        borderColor: "var(--border)",
                        borderRadius: "10px",
                        color: "var(--foreground)",
                        fontSize: "12px",
                      }}
                    />
                    <Bar
                      dataKey="conversions"
                      name="Conversions"
                      fill="var(--chart-primary)"
                      radius={[6, 6, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {/* REPORTS TAB */}
          {activeTab === "reports" && (
            <div className="rounded-xl border border-border bg-surface p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-display text-base font-semibold text-foreground">
                    Executive Summary Draft — {client.name}
                  </h3>
                  <p className="text-xs text-foreground-muted">
                    Illustrative report preview ({dateRange} window)
                  </p>
                </div>
                <Badge tone="neutral">Sample Only · Not Exported</Badge>
              </div>
              <p className="text-sm leading-relaxed text-foreground-muted">
                During the selected {dateRange} window, total illustrative spend reached{" "}
                <strong className="text-foreground">{formatCurrency(rangeData.kpis.spend)}</strong>{" "}
                generating{" "}
                <strong className="text-foreground">
                  {formatNumber(rangeData.kpis.conversions)} conversions
                </strong>{" "}
                at an average CPA of{" "}
                <strong className="text-foreground">{formatCurrency(rangeData.kpis.cpa)}</strong>{" "}
                and ROAS of{" "}
                <strong className="text-accent">{rangeData.kpis.roas.toFixed(2)}x</strong>.
              </p>
              <div className="rounded-lg border border-border bg-background/70 p-3 text-xs text-foreground-muted">
                Recommended next step: Review pending items in the Approvals tab prior to the next
                client check-in.
              </div>
            </div>
          )}

          {/* APPROVALS TAB */}
          {activeTab === "approvals" && (
            <div className="space-y-3">
              {client.recommendations.map((rec) => {
                const decision = decisions[rec.id];
                return (
                  <div
                    key={rec.id}
                    className="rounded-xl border border-border bg-surface p-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <Badge tone={rec.priority === "High" ? "warning" : "info"}>
                          {rec.priority}
                        </Badge>
                        <span className="text-sm font-semibold text-foreground">{rec.title}</span>
                      </div>
                      <p className="text-xs text-foreground-muted">{rec.proposedAction}</p>
                      <p className="text-[11px] text-success">{rec.guardrailCheck}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {decision ? (
                        <Badge tone={decision === "approved" ? "success" : "neutral"}>
                          {decision === "approved" ? "Simulated: Approved" : "Dismissed"}
                        </Badge>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => handleRecDecision(rec, "approved")}
                            className="inline-flex items-center gap-1 rounded-md bg-accent px-3 py-1.5 text-xs font-semibold text-accent-foreground hover:bg-accent-hover cursor-pointer"
                          >
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            Approve
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRecDecision(rec, "dismissed")}
                            className="inline-flex items-center gap-1 rounded-md border border-border bg-surface-elevated px-3 py-1.5 text-xs font-medium text-foreground cursor-pointer"
                          >
                            Dismiss
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
