import { NextResponse } from "next/server";
import { earlyAccessSchema } from "@/lib/validation/forms";
import { createDedupeKey, getLeadRepository } from "@/lib/repositories/lead-repository";
import { checkRateLimit, getClientIdentifier } from "@/lib/services/rate-limit";

export async function POST(request: Request) {
  try {
    const clientId = getClientIdentifier(request);
    const rate = checkRateLimit(`early-access:${clientId}`);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          ok: false,
          error: "Too many submissions from this client. Please try again shortly.",
        },
        {
          status: 429,
          headers: { "Retry-After": String(rate.retryAfterSeconds ?? 60) },
        }
      );
    }

    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json({ ok: false, error: "Invalid request payload." }, { status: 400 });
    }

    const parsed = earlyAccessSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please review the highlighted fields and try again.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { website: _honeypot, ...cleanData } = parsed.data;
    void _honeypot;

    const dedupeKey = createDedupeKey([cleanData.workEmail, cleanData.companyName]);
    const repo = getLeadRepository();
    const { record, duplicate } = await repo.save("early-access", dedupeKey, cleanData);

    return NextResponse.json(
      {
        ok: true,
        duplicate,
        id: record.id,
        storageMode: record.storageMode,
        message: duplicate
          ? "We already recorded an early-access inquiry for this email and company."
          : "Your early-access inquiry has been recorded.",
      },
      { status: duplicate ? 200 : 201 }
    );
  } catch (err) {
    console.error("Early access submission failed:", err);
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to save your submission right now. Please try again later.",
      },
      { status: 500 }
    );
  }
}
