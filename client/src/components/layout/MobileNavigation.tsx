"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { NAV_LINKS } from "@/config/navigation";
import { BrandMark } from "@/components/ui/BrandMark";
import { ThemeSelector } from "@/components/theme/ThemeSelector";
import { AppearanceToggle } from "@/components/theme/AppearanceToggle";
import { ButtonLink } from "@/components/ui/Button";

export function MobileNavigation({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
    >
      <div
        className="fixed inset-0 bg-black/55 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="fixed inset-y-0 right-0 flex w-full max-w-sm flex-col border-l border-border bg-background shadow-2xl">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <Link href="/" onClick={onClose}>
            <BrandMark />
          </Link>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-foreground hover:bg-surface-elevated"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-6 space-y-4">
          <ul className="space-y-1">
            {NAV_LINKS.map((navLink) =>
              navLink.items ? (
                <li key={navLink.id} className="pt-2">
                  <p className="mb-1.5 px-3 text-[11px] font-semibold uppercase tracking-wider text-foreground-muted">
                    {navLink.label}
                  </p>
                  <ul className="space-y-1 pl-2">
                    {navLink.items.map((item) => (
                      <li key={item.title}>
                        <Link
                          href={item.href}
                          onClick={onClose}
                          className="block rounded-lg px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-surface"
                        >
                          {item.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li key={navLink.id}>
                  <Link
                    href={navLink.href!}
                    onClick={onClose}
                    className="block rounded-lg px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-surface"
                  >
                    {navLink.label}
                  </Link>
                </li>
              )
            )}
          </ul>

          <div className="border-t border-border pt-5 space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-foreground-muted">
              Theme &amp; Appearance
            </p>
            <ThemeSelector compact />
            <AppearanceToggle showLabel />
          </div>
        </div>

        <div className="border-t border-border p-5">
          <ButtonLink href="/contact" onClick={onClose} className="w-full" size="lg">
            Let&apos;s Talk
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
