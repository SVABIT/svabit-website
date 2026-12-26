"use client";

import React, { useState } from "react";
import { CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";

const PLATFORM_OPTIONS = [
  "Google Ads",
  "Meta Ads",
  "Google Analytics",
  "Google Search Console",
  "LinkedIn Ads",
  "Spreadsheets / Custom Reports",
];

export function EarlyAccessForm() {
  const [fullName, setFullName] = useState("");
  const [workEmail, setWorkEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [role, setRole] = useState("");
  const [agencySize, setAgencySize] = useState("");
  const [clientCount, setClientCount] = useState("");
  const [platforms, setPlatforms] = useState<string[]>([]);
  const [biggestChallenge, setBiggestChallenge] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState(""); // honeypot

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [success, setSuccess] = useState<{ message: string; id: string; storageMode: string } | null>(
    null
  );

  const togglePlatform = (name: string) => {
    setPlatforms((prev) =>
      prev.includes(name) ? prev.filter((p) => p !== name) : [...prev, name]
    );
  };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setFieldErrors({});

    try {
      const res = await fetch("/api/early-access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          workEmail,
          companyName,
          role,
          consent,
          agencySize: agencySize || undefined,
          clientCount: clientCount || undefined,
          platforms: platforms.length ? platforms : undefined,
          biggestChallenge: biggestChallenge || undefined,
          website,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Please check your inputs and try again.");
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        return;
      }
      setSuccess({
        message: data.message,
        id: data.id,
        storageMode: data.storageMode,
      });
    } catch {
      setError("Network error while submitting. Please try again.");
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
          No external email or third-party CRM was contacted in this local environment.
        </p>
      </div>
    );
  }

  const inputClass =
    "mt-1.5 block w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-foreground-muted/70 focus:border-accent focus:outline-none";

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-border bg-surface p-6 sm:p-8 space-y-6"
      noValidate
    >
      {/* Honeypot */}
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
          <label htmlFor="ea-fullName" className="block text-sm font-medium text-foreground">
            Full name <span className="text-accent">*</span>
          </label>
          <input
            id="ea-fullName"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Alex Morgan"
            className={inputClass}
          />
          {fieldErrors.fullName && (
            <p className="mt-1 text-xs text-error">{fieldErrors.fullName[0]}</p>
          )}
        </div>

        <div>
          <label htmlFor="ea-workEmail" className="block text-sm font-medium text-foreground">
            Work email <span className="text-accent">*</span>
          </label>
          <input
            id="ea-workEmail"
            type="email"
            required
            value={workEmail}
            onChange={(e) => setWorkEmail(e.target.value)}
            placeholder="alex@youragency.com"
            className={inputClass}
          />
          {fieldErrors.workEmail && (
            <p className="mt-1 text-xs text-error">{fieldErrors.workEmail[0]}</p>
          )}
        </div>

        <div>
          <label htmlFor="ea-companyName" className="block text-sm font-medium text-foreground">
            Agency or company name <span className="text-accent">*</span>
          </label>
          <input
            id="ea-companyName"
            type="text"
            required
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="Example Digital Agency"
            className={inputClass}
          />
          {fieldErrors.companyName && (
            <p className="mt-1 text-xs text-error">{fieldErrors.companyName[0]}</p>
          )}
        </div>

        <div>
          <label htmlFor="ea-role" className="block text-sm font-medium text-foreground">
            Role <span className="text-accent">*</span>
          </label>
          <select
            id="ea-role"
            required
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className={inputClass}
          >
            <option value="">Select your role</option>
            <option value="Agency Founder / Owner">Agency Founder / Owner</option>
            <option value="Performance Marketing Manager">Performance Marketing Manager</option>
            <option value="Paid Media / PPC Specialist">Paid Media / PPC Specialist</option>
            <option value="Marketing Operations Manager">Marketing Operations Manager</option>
            <option value="Client Account Manager">Client Account Manager</option>
            <option value="Other">Other</option>
          </select>
          {fieldErrors.role && <p className="mt-1 text-xs text-error">{fieldErrors.role[0]}</p>}
        </div>

        <div>
          <label htmlFor="ea-agencySize" className="block text-sm font-medium text-foreground">
            Agency size <span className="text-foreground-muted text-xs">(optional)</span>
          </label>
          <select
            id="ea-agencySize"
            value={agencySize}
            onChange={(e) => setAgencySize(e.target.value)}
            className={inputClass}
          >
            <option value="">Prefer not to say</option>
            <option value="1-5">1–5 people</option>
            <option value="6-15">6–15 people</option>
            <option value="16-50">16–50 people</option>
            <option value="51+">51+ people</option>
          </select>
        </div>

        <div>
          <label htmlFor="ea-clientCount" className="block text-sm font-medium text-foreground">
            Client accounts managed <span className="text-foreground-muted text-xs">(optional)</span>
          </label>
          <select
            id="ea-clientCount"
            value={clientCount}
            onChange={(e) => setClientCount(e.target.value)}
            className={inputClass}
          >
            <option value="">Prefer not to say</option>
            <option value="1-10">1–10 accounts</option>
            <option value="11-30">11–30 accounts</option>
            <option value="31-100">31–100 accounts</option>
            <option value="100+">100+ accounts</option>
          </select>
        </div>
      </div>

      <div>
        <span className="block text-sm font-medium text-foreground">
          Marketing platforms currently used{" "}
          <span className="text-foreground-muted text-xs">(optional)</span>
        </span>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {PLATFORM_OPTIONS.map((p) => {
            const active = platforms.includes(p);
            return (
              <button
                key={p}
                type="button"
                onClick={() => togglePlatform(p)}
                className={
                  active
                    ? "rounded-lg border border-accent bg-accent-subtle px-3 py-1.5 text-xs font-semibold text-accent cursor-pointer"
                    : "rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground-muted hover:text-foreground cursor-pointer"
                }
              >
                {p}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label htmlFor="ea-challenge" className="block text-sm font-medium text-foreground">
          Biggest operational challenge{" "}
          <span className="text-foreground-muted text-xs">(optional)</span>
        </label>
        <textarea
          id="ea-challenge"
          rows={4}
          value={biggestChallenge}
          onChange={(e) => setBiggestChallenge(e.target.value)}
          placeholder="Tell us about the most repetitive or fragmented part of your agency workflow..."
          className={inputClass}
        />
      </div>

      <div>
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-1 h-4 w-4 rounded border-border accent-[var(--accent)]"
          />
          <span className="text-xs leading-relaxed text-foreground-muted">
            I agree to receive relevant communications from SVABIT regarding product discovery and
            potential early access. <span className="text-accent">*</span>
          </span>
        </label>
        {fieldErrors.consent && (
          <p className="mt-1 text-xs text-error">{fieldErrors.consent[0]}</p>
        )}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-t border-border pt-5">
        <p className="text-xs text-foreground-muted">
          Submissions are validated and stored locally in development mode.
        </p>
        <Button type="submit" size="lg" disabled={submitting}>
          {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
          {submitting ? "Submitting..." : "Submit Early Access Request"}
        </Button>
      </div>
    </form>
  );
}
