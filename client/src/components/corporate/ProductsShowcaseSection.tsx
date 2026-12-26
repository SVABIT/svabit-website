import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Mic, TrendingUp } from "lucide-react";
import { PRODUCTS_CATALOG } from "@/config/products";
import { Reveal } from "@/components/animations/Reveal";
import { Badge } from "@/components/ui/Badge";

export function ProductsShowcaseSection() {
  return (
    <section id="products" className="border-b border-border bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              Our Products
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Products That Solve Real Problems.
            </h2>
            <p className="text-base text-foreground-muted">
              Every product we build starts with a problem worth solving. Explore what we
              are building at SVABiT.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {PRODUCTS_CATALOG.map((product, idx) => {
            const Icon = product.id === "digital-marketing" ? TrendingUp : Mic;
            return (
              <Reveal key={product.id} delay={idx * 0.08}>
                <Link
                  href={product.href}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-border bg-surface p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-xl"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent/30 bg-accent-subtle text-accent">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div>
                          <span className="text-xs font-semibold uppercase tracking-wider text-foreground-muted">
                            Product {product.number} · {product.category}
                          </span>
                          <h3 className="font-display text-2xl font-bold text-foreground">
                            {product.name}
                          </h3>
                        </div>
                      </div>
                      <Badge tone="neutral">{product.status}</Badge>
                    </div>

                    <p className="mt-5 text-base font-medium text-foreground">
                      {product.subtitle}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
                      {product.description}
                    </p>

                    <ul className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {product.capabilities.map((cap) => (
                        <li
                          key={cap}
                          className="flex items-center gap-2 text-xs text-foreground-muted"
                        >
                          <CheckCircle2
                            className="h-3.5 w-3.5 shrink-0 text-accent"
                            aria-hidden="true"
                          />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 flex items-center justify-between border-t border-border pt-5">
                    <span className="text-sm font-semibold text-accent transition-transform group-hover:translate-x-0.5">
                      {product.ctaLabel} →
                    </span>
                    <ArrowRight
                      className="h-4 w-4 text-foreground-muted transition-transform group-hover:translate-x-1 group-hover:text-accent"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
