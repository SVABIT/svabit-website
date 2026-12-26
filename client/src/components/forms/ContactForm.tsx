"use client";

import React, { useState } from "react";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [success, setSuccess] = useState<{ message: string; id: string; storageMode: string } | null>(
    null
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setFieldErrors({});

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          companyName: companyName || undefined,
          subject,
          message,
          website,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Please check your inputs and try again.");
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        return;
      }
      setSuccess({ message: data.message, id: data.id, storageMode: data.storageMode });
    } catch {
      setError("Network error while sending message. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (success) {
    return (
      <div className="rounded-2xl border border-success/40 bg-surface p-8 text-center">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[var(--success-subtle)] text-success">
          <CheckCircle2 className="h-6 w-6" />
        </span>
        <h2 className="mt-4 font-display text-2xl font-bold text-foreground">
          {success.message}
        </h2>
        <p className="mt-2 text-sm text-foreground-muted">
          Reference ID: <code className="font-mono text-xs text-foreground">{success.id}</code>
        </p>
        <p className="mt-3 text-xs text-foreground-muted">
          Development storage mode: <strong className="text-foreground">{success.storageMode}</strong>.
        </p>
      </div>
    );
  }

  const inputClass =
    "mt-1.5 block w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-foreground-muted/70 focus:border-accent focus:outline-none";

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-border bg-surface p-6 sm:p-8 space-y-5"
      noValidate
    >
      <input
        type="text"
        name="website"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-error/40 bg-[var(--error-subtle)] p-3.5 text-sm text-error"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className="block text-sm font-medium text-foreground">
            Name <span className="text-accent">*</span>
          </label>
          <input
            id="c-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className={inputClass}
          />
          {fieldErrors.name && <p className="mt-1 text-xs text-error">{fieldErrors.name[0]}</p>}
        </div>

        <div>
          <label htmlFor="c-email" className="block text-sm font-medium text-foreground">
            Email <span className="text-accent">*</span>
          </label>
          <input
            id="c-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className={inputClass}
          />
          {fieldErrors.email && <p className="mt-1 text-xs text-error">{fieldErrors.email[0]}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="c-company" className="block text-sm font-medium text-foreground">
            Company name <span className="text-foreground-muted text-xs">(optional)</span>
          </label>
          <input
            id="c-company"
            type="text"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="Your company or agency"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="c-subject" className="block text-sm font-medium text-foreground">
            Subject <span className="text-accent">*</span>
          </label>
          <input
            id="c-subject"
            type="text"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Product discovery inquiry"
            className={inputClass}
          />
          {fieldErrors.subject && <p className="mt-1 text-xs text-error">{fieldErrors.subject[0]}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="c-message" className="block text-sm font-medium text-foreground">
          Message <span className="text-accent">*</span>
        </label>
        <textarea
          id="c-message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="How can our founding team help?"
          className={inputClass}
        />
        {fieldErrors.message && <p className="mt-1 text-xs text-error">{fieldErrors.message[0]}</p>}
      </div>

      <div className="flex justify-end border-t border-border pt-5">
        <Button type="submit" size="lg" disabled={submitting}>
          {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
          {submitting ? "Sending..." : "Send Message"}
        </Button>
      </div>
    </form>
  );
}
