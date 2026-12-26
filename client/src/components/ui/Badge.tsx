import React from "react";
import { cn } from "@/lib/utils/cn";

type BadgeTone = "neutral" | "accent" | "success" | "warning" | "error" | "info";

const toneStyles: Record<BadgeTone, string> = {
  neutral: "bg-surface-elevated text-foreground-muted border-border",
  accent: "bg-accent-subtle text-accent border-accent/25",
  success: "border-success/30 text-success bg-[var(--success-subtle)]",
  warning: "border-warning/30 text-warning bg-[var(--warning-subtle)]",
  error: "border-error/30 text-error bg-[var(--error-subtle)]",
  info: "border-info/30 text-info bg-[var(--info-subtle)]",
};

export function Badge({
  children,
  tone = "neutral",
  className,
}: {
  children: React.ReactNode;
  tone?: BadgeTone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium",
        toneStyles[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
