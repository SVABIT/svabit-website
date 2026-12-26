import React from "react";
import { Badge } from "@/components/ui/Badge";

export function PageHeader({
  badge,
  title,
  description,
  children,
}: {
  badge?: string;
  title: string;
  description: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-border/70 bg-gradient-to-b from-background-secondary/60 to-background py-16 sm:py-22">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[540px] -translate-x-1/2 rounded-full theme-glow opacity-70"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          {badge && (
            <Badge tone="accent" className="mb-4">
              {badge}
            </Badge>
          )}
          <h1 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-[54px] lg:leading-[1.08]">
            {title}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-foreground-muted sm:text-lg">
            {description}
          </p>
          {children && <div className="mt-8">{children}</div>}
        </div>
      </div>
    </section>
  );
}
