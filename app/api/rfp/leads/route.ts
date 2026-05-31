/**
 * POST /api/rfp/leads
 *
 * Email capture gate for the RFP Radar tool. Upserts subscriber to MailerLite
 * and marks the session token as having a captured lead so /api/rfp/checklist
 * will serve the full checklist.
 */

import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { upsertSubscriber } from "@/lib/mailerlite";
import { markLeadCaptured } from "@/lib/session-store";

export const runtime = "nodejs";

const LeadSchema = z.object({
  email: z.string().email("A valid email address is required."),
  name: z.string().min(1, "Name is required.").max(100),
  company: z.string().max(150).optional(),
  token: z.string().min(1, "A valid session token is required."),
});

export async function POST(req: NextRequest): Promise<NextResponse> {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = LeadSchema.safeParse(body);
  if (!parsed.success) {
    const firstError = parsed.error.issues[0]?.message ?? "Invalid input.";
    return NextResponse.json({ error: firstError }, { status: 400 });
  }

  const { email, name, company, token } = parsed.data;

  const result = await upsertSubscriber({ email, name, company });
  if (!result.success) {
    console.error("[rfp/leads] MailerLite upsert failed:", result.error);
  }

  const marked = markLeadCaptured(token);
  if (!marked) {
    return NextResponse.json(
      {
        error:
          "Your session has expired. Please re-submit your RFP to get a new checklist.",
      },
      { status: 410 }
    );
  }

  return NextResponse.json({ success: true });
}
