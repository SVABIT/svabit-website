import type { Metadata } from "next";
import { BookOpen, CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { CTASection } from "@/components/sections/CTASection";
import { Badge } from "@/components/ui/Badge";
import { RESOURCE_ARTICLES } from "@/data/resources";

export const metadata: Metadata = {
  title: "Resources & Insights",
  description:
    "Original perspectives from SVABIT on agency operations, deterministic automation rules, and human-in-the-loop AI workflows.",
};

export default function ResourcesPage() {
  return (
    <>
      <PageHeader
        badge="Insights"
        title="Practical thinking on agency operations and automation."
        description="Notes from our product discovery and engineering approach—focused on solving real operational friction without hype."
      />

      <section className="border-b border-border/70 bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8">
          {RESOURCE_ARTICLES.map((article) => (
            <article
              key={article.slug}
              id={article.slug}
              className="rounded-2xl border border-border bg-surface p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center gap-3">
                <Badge tone="accent">{article.category}</Badge>
                <span className="inline-flex items-center gap-1.5 text-xs text-foreground-muted">
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  {article.readTime}
                </span>
              </div>
              <h2 className="mt-4 font-display text-2xl font-bold text-foreground">
                {article.title}
              </h2>
              <p className="mt-2 text-sm font-medium text-foreground-muted">{article.summary}</p>

              <div className="mt-5 space-y-3 text-sm leading-relaxed text-foreground-muted">
                {article.body.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              <div className="mt-6 rounded-xl border border-border bg-background/70 p-4">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-accent">
                  Key Takeaways
                </div>
                <ul className="mt-2.5 space-y-1.5">
                  {article.keyTakeaways.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-xs text-foreground">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CTASection />
    </>
  );
}
