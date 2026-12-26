import type { Metadata } from "next";
import { Mail, MessageSquare } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata: Metadata = {
  title: "Contact SVABIT",
  description: "Reach out to the SVABIT founding team for product discovery or general inquiries.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        badge="Contact"
        title="Start a conversation with our team."
        description="Whether you run a digital marketing agency, have questions about our product direction, or want to connect with the founders, send us a note."
      />

      <section className="bg-background py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <ContactForm />
          </div>

          <aside className="lg:col-span-4 space-y-5">
            <div className="rounded-2xl border border-border bg-surface p-6 space-y-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-subtle text-accent">
                <MessageSquare className="h-5 w-5" />
              </span>
              <h2 className="font-display text-lg font-bold text-foreground">
                Founder-led conversations
              </h2>
              <p className="text-sm leading-relaxed text-foreground-muted">
                Every inquiry is reviewed directly by our founding team. Remember, SVABIT is a
                software product startup—not a digital marketing agency.
              </p>
              <div className="flex items-center gap-2 border-t border-border pt-4 text-xs text-foreground-muted">
                <Mail className="h-4 w-4 text-accent" />
                <span>Configure contact email in site config before launch.</span>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
