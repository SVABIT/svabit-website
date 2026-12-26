"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  BookOpen,
  Building2,
  ChevronDown,
  Compass,
  Grid,
  HelpCircle,
  Layers,
  Mail,
  Menu,
  Mic,
  Target,
  TrendingUp,
  Workflow,
} from "lucide-react";
import { NAV_LINKS, NavItem } from "@/config/navigation";
import { BrandMark } from "@/components/ui/BrandMark";
import { ThemeSelector } from "@/components/theme/ThemeSelector";
import { AppearanceToggle } from "@/components/theme/AppearanceToggle";
import { ButtonLink } from "@/components/ui/Button";
import { MobileNavigation } from "./MobileNavigation";
import { cn } from "@/lib/utils/cn";

const ICON_MAP: Record<NavItem["iconName"], React.ComponentType<{ className?: string }>> = {
  Layers,
  TrendingUp,
  Workflow,
  BarChart3,
  Building2,
  Target,
  BookOpen,
  HelpCircle,
  Compass,
  Mail,
  Mic,
  Grid,
};

export function Navbar() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setOpenMenu(null);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpenMenu(null);
    }
    function handleClickOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    }
    document.addEventListener("keydown", handleKey);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <>
      <header
        ref={navRef}
        className={cn(
          "sticky top-0 z-40 w-full transition-colors duration-200",
          scrolled
            ? "border-b border-border bg-background/90 backdrop-blur-md"
            : "border-b border-transparent bg-background/70 backdrop-blur-sm"
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="shrink-0" aria-label="SVABIT Home">
            <BrandMark />
          </Link>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {NAV_LINKS.map((navLink) => {
              if (!navLink.items) {
                const isActive = pathname === navLink.href;
                return (
                  <Link
                    key={navLink.id}
                    href={navLink.href!}
                    className={cn(
                      "inline-flex items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                      isActive
                        ? "text-foreground bg-surface"
                        : "text-foreground-muted hover:text-foreground hover:bg-surface/60"
                    )}
                  >
                    {navLink.label}
                  </Link>
                );
              }

              const isOpen = openMenu === navLink.id;
              const isActive = navLink.items.some((item) => pathname.startsWith(item.href));
              return (
                <div key={navLink.id} className="relative">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-haspopup="menu"
                    onClick={() => setOpenMenu(isOpen ? null : navLink.id)}
                    className={cn(
                      "inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors cursor-pointer",
                      isActive || isOpen
                        ? "text-foreground bg-surface"
                        : "text-foreground-muted hover:text-foreground hover:bg-surface/60"
                    )}
                  >
                    {navLink.label}
                    <ChevronDown
                      className={cn("h-3.5 w-3.5 transition-transform", isOpen && "rotate-180")}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div
                      role="menu"
                      className={cn(
                        "absolute left-1/2 top-full z-50 mt-2 -translate-x-1/2 rounded-xl border border-border bg-surface p-2 shadow-2xl",
                        navLink.items.length >= 4 ? "w-[540px] grid grid-cols-2 gap-1" : "w-[340px] space-y-1"
                      )}
                    >
                      {navLink.items.map((item) => {
                        const Icon = ICON_MAP[item.iconName];
                        const itemActive = pathname === item.href;
                        return (
                          <Link
                            key={item.title}
                            href={item.href}
                            role="menuitem"
                            onClick={() => setOpenMenu(null)}
                            className={cn(
                              "flex items-start gap-3 rounded-lg p-3 transition-colors",
                              itemActive
                                ? "bg-accent-subtle text-foreground"
                                : "hover:bg-surface-elevated"
                            )}
                          >
                            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border bg-background-secondary text-accent">
                              <Icon className="h-4 w-4" aria-hidden="true" />
                            </span>
                            <div>
                              <div className="text-sm font-medium text-foreground">
                                {item.title}
                              </div>
                              <p className="mt-0.5 text-xs leading-relaxed text-foreground-muted">
                                {item.description}
                              </p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-2">
            <ThemeSelector />
            <AppearanceToggle />
            <ButtonLink href="/contact" size="sm" className="ml-1">
              Let&apos;s Talk
            </ButtonLink>
          </div>

          <div className="flex lg:hidden items-center gap-2">
            <AppearanceToggle />
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-foreground hover:bg-surface-elevated"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      <MobileNavigation open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
