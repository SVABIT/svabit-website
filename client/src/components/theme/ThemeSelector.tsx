"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Palette } from "lucide-react";
import { BRAND_THEMES, BrandThemeId } from "@/config/themes";
import { useTheme } from "./ThemeProvider";
import { cn } from "@/lib/utils/cn";

export function ThemeSelector({ compact = false }: { compact?: boolean }) {
  const { theme, mode, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const isLight = mode === "light";
  const activeConfig = BRAND_THEMES.find((t) => t.id === theme) ?? BRAND_THEMES[0];
  const activeLabel = isLight ? activeConfig.lightShortName : activeConfig.shortName;
  const activeName = isLight ? activeConfig.lightName : activeConfig.name;

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    if (open) {
      document.addEventListener("keydown", handleKeyDown);
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);

  const handleSelect = (id: BrandThemeId) => {
    setTheme(id);
    setOpen(false);
  };

  return (
    <div ref={containerRef} className={cn("relative", compact && "w-full")}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${isLight ? "Light mode scheme" : "Brand theme"}: ${activeName}`}
        className={cn(
          "inline-flex items-center gap-2 rounded-lg border border-border bg-surface/80 px-2.5 py-2 text-xs font-medium text-foreground transition-colors hover:bg-surface-elevated cursor-pointer",
          compact && "w-full justify-between px-3 py-2.5 text-sm"
        )}
      >
        <span className="flex items-center gap-2">
          <Palette className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          <span className={cn(compact ? "inline" : "hidden xl:inline")}>
            {isLight ? `Light · ${activeLabel}` : activeLabel}
          </span>
          <span className="flex items-center -space-x-1" aria-hidden="true">
            {activeConfig.swatches[mode].map((hex, i) => (
              <span
                key={i}
                className="h-2.5 w-2.5 rounded-full ring-1 ring-border"
                style={{ backgroundColor: hex }}
              />
            ))}
          </span>
        </span>
        <ChevronDown
          className={cn("h-3.5 w-3.5 text-foreground-muted transition-transform", open && "rotate-180")}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={isLight ? "Select light mode color scheme" : "Select dark mode brand theme"}
          className={cn(
            "absolute z-50 mt-2 rounded-xl border border-border bg-surface p-1.5 shadow-xl",
            compact ? "left-0 right-0" : "right-0 w-72"
          )}
        >
          <div className="px-2.5 py-1.5 text-[11px] font-medium uppercase tracking-wider text-foreground-muted">
            {isLight ? "Light Mode Schemes" : "Dark Mode Themes"}
          </div>
          <div className="space-y-1">
            {BRAND_THEMES.map((item) => {
              const isSelected = item.id === theme;
              const displayName = isLight ? item.lightName : item.name;
              const displayDesc = isLight ? item.lightPersonality : item.personality;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => handleSelect(item.id)}
                  className={cn(
                    "flex w-full items-start justify-between gap-3 rounded-lg px-2.5 py-2.5 text-left transition-colors cursor-pointer",
                    isSelected
                      ? "bg-accent-subtle text-foreground"
                      : "text-foreground hover:bg-surface-elevated"
                  )}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-sm font-medium">
                      <span className="truncate">{displayName}</span>
                    </div>
                    <p className="mt-0.5 text-xs text-foreground-muted">{displayDesc}</p>
                    <div className="mt-2 flex items-center gap-1.5">
                      {item.swatches[mode].map((hex, i) => (
                        <span
                          key={i}
                          className="h-3.5 w-6 rounded border border-border/70"
                          style={{ backgroundColor: hex }}
                          title={hex}
                        />
                      ))}
                    </div>
                  </div>
                  {isSelected && (
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

