import React from "react";
import Link from "next/link";
import { FOOTER_COLUMNS } from "@/config/navigation";
import { SITE_CONFIG } from "@/config/site";
import { BrandMark } from "@/components/ui/BrandMark";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background-secondary">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" aria-label="SVABIT Home">
              <BrandMark />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-foreground-muted">
              SVABiT is a product-focused technology company building intelligent software
              solutions for real-world problems.
            </p>
            <p className="text-xs text-foreground-muted">
              Engineering What&apos;s Next.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.heading}>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">
                  {column.heading}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-foreground-muted transition-colors hover:text-accent"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-foreground-muted">
            © {SITE_CONFIG.copyrightYear} {SITE_CONFIG.companyName}. All rights reserved.
          </p>
          <p className="text-xs text-foreground-muted">
            Product concepts and dashboard figures on this site are illustrative.
          </p>
        </div>

        <div
          aria-hidden="true"
          className="mt-10 select-none overflow-hidden text-center"
        >
          <p className="font-display text-[clamp(4rem,16vw,12rem)] font-bold leading-none tracking-[0.08em] text-foreground/[0.04]">
            SVAB<span className="text-accent/15">I</span>T
          </p>
        </div>
      </div>
    </footer>
  );
}
