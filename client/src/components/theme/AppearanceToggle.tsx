"use client";

import React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { cn } from "@/lib/utils/cn";

export function AppearanceToggle({ showLabel = false }: { showLabel?: boolean }) {
  const { mode, toggleMode } = useTheme();
  const isDark = mode === "dark";

  return (
    <button
      type="button"
      onClick={toggleMode}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-surface/80 text-foreground transition-colors hover:bg-surface-elevated",
        showLabel ? "w-full px-3 py-2.5 text-sm font-medium" : "h-9 w-9"
      )}
    >
      {isDark ? (
        <Sun className="h-4 w-4 text-accent" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4 text-accent" aria-hidden="true" />
      )}
      {showLabel && <span>{isDark ? "Light Appearance" : "Dark Appearance"}</span>}
    </button>
  );
}
