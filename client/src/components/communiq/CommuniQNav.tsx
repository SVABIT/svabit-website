import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";

const SUB_LINKS = [
  { label: "Overview", href: "#overview" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Features", href: "#features" },
  { label: "Assessment", href: "#assessment" },
  { label: "Technology", href: "#technology" },
  { label: "Research & Vision", href: "#research-vision" },
];

export function CommuniQNav() {
  return (
    <div className="border-b border-border bg-background-secondary/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground-muted transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            SVABiT
          </Link>
          <span className="text-border">/</span>
          <div className="flex items-center gap-2">
            <span className="font-display text-sm font-bold text-foreground">
              CommuniQ
            </span>
            <span className="rounded border border-border bg-surface px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-accent">
              An SVABiT Product
            </span>
          </div>
        </div>

        <nav
          aria-label="CommuniQ sections"
          className="hidden md:flex items-center gap-5"
        >
          {SUB_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium text-foreground-muted transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <ButtonLink href="/contact" size="sm">
          Contact SVABiT
        </ButtonLink>
      </div>
    </div>
  );
}
