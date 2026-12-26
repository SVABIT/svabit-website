import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { EarlyAccessForm } from "@/components/forms/EarlyAccessForm";

export const metadata: Metadata = {
  title: "Request Early Access",
  description:
    "Register your interest in product discovery conversations and potential early access to SVABIT's Marketing Automation Platform.",
};

export default function EarlyAccessPage() {
  return (
    <>
      <PageHeader
        badge="Discovery & Early Access"
        title="Help shape what we build first."
        description="Our platform is currently in development and discovery. Share a few details about your agency so our founding team can follow up on workflow challenges and potential early access."
      />

      <section className="bg-background py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <EarlyAccessForm />
          </div>

          <aside className="lg:col-span-4 space-y-5">
            <div className="rounded-2xl border border-border bg-surface p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-foreground">What to expect</h2>
              <ul className="space-y-3 text-sm text-foreground-muted">
                {[
                  "We are not operating a live public beta yet—this form registers discovery interest.",
                  "Your feedback directly informs our MVP scope and integration priorities.",
                  "No obligation, no sales spam, and no unconfirmed pricing commitments.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
