/**
 * POST /api/subscribe
 *
 * Receives lead form submissions from lead-magnet pages and posts them to MailerLite.
 * Routes to different MailerLite groups based on the `magnet` field.
 *
 * Behavior preserved from the original api/subscribe.js:
 * - Magnet allowlist (rfp-extractor, starter-kit)
 * - ?smoke=1 short-circuit for deploy-guard
 * - Honeypot field
 * - IP-based rate limiting
 *
 * Required env vars: MAILERLITE_API_KEY, MAILERLITE_GROUP_ID
 * Optional: MAILERLITE_STARTER_KIT_GROUP_ID
 */

import { NextRequest, NextResponse } from "next/server";

export const maxDuration = 10;

const MAGNET_GROUPS: Record<string, () => string | undefined> = {
  "rfp-extractor": () => process.env.MAILERLITE_GROUP_ID,
  "starter-kit": () =>
    process.env.MAILERLITE_STARTER_KIT_GROUP_ID || "185853422226900306",
};

const RATE_LIMIT_WINDOW_MS = 60 * 1000;
const RATE_LIMIT_MAX = 10;
const rateLimitStore = new Map<string, { count: number; start: number }>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitStore.get(ip) ?? { count: 0, start: now };
  if (now - entry.start > RATE_LIMIT_WINDOW_MS) {
    entry.count = 0;
    entry.start = now;
  }
  entry.count += 1;
  rateLimitStore.set(ip, entry);
  return entry.count > RATE_LIMIT_MAX;
}

function validEmail(s: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
}

function getIP(req: NextRequest): string {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown"
  );
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  const apiKey = process.env.MAILERLITE_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { success: false, error: "Server not configured" },
      { status: 500 }
    );
  }

  const ip = getIP(req);
  if (rateLimited(ip)) {
    return NextResponse.json(
      { success: false, error: "Too many requests. Try again in a minute." },
      { status: 429 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    body = {};
  }

  // Honeypot
  if (body.website) {
    return NextResponse.json({ success: true });
  }

  const firstName = String(body.firstName ?? "").trim().slice(0, 80);
  const email = String(body.email ?? "").trim().toLowerCase().slice(0, 254);
  const firmName = String(body.firmName ?? "").trim().slice(0, 120);
  const role = String(body.role ?? "").trim().slice(0, 60);
  const magnet = String(body.magnet ?? "rfp-extractor").trim();

  if (!firstName) {
    return NextResponse.json(
      { success: false, error: "First name is required." },
      { status: 400 }
    );
  }
  if (!validEmail(email)) {
    return NextResponse.json(
      { success: false, error: "Valid email is required." },
      { status: 400 }
    );
  }

  const groupResolver = MAGNET_GROUPS[magnet];
  if (!groupResolver) {
    return NextResponse.json(
      { success: false, error: "Unknown lead magnet." },
      { status: 400 }
    );
  }
  const groupId = groupResolver();
  if (!groupId) {
    return NextResponse.json(
      { success: false, error: "Server not configured for this magnet." },
      { status: 500 }
    );
  }

  // Smoke short-circuit: ?smoke=1 returns success without calling MailerLite.
  // Validation above still runs, so every code path except the outbound POST is exercised.
  const isSmoke = req.nextUrl.searchParams.get("smoke") === "1";
  if (isSmoke) {
    return NextResponse.json({ success: true, smoke: true });
  }

  try {
    const mlRes = await fetch("https://connect.mailerlite.com/api/subscribers", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        email,
        fields: { name: firstName, company: firmName, role },
        groups: [groupId],
        status: "active",
      }),
    });

    if (!mlRes.ok) {
      // Log status only, never log email addresses or tokens
      console.warn("MailerLite subscribe failed with status", mlRes.status);
      return NextResponse.json(
        { success: false, error: "Subscription service error. Please try again." },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : "unknown";
    console.error("Subscribe handler error:", message);
    return NextResponse.json(
      { success: false, error: "Server error. Please try again." },
      { status: 500 }
    );
  }
}
