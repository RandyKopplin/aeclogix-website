/**
 * GET /api/rfp/checklist?token=...
 *
 * Returns the full checklist for a token only after the lead has been captured.
 */

import { NextRequest, NextResponse } from "next/server";
import { getChecklist } from "@/lib/session-store";

export const runtime = "nodejs";

export async function GET(req: NextRequest): Promise<NextResponse> {
  const token = req.nextUrl.searchParams.get("token");

  if (!token) {
    return NextResponse.json({ error: "Missing token." }, { status: 400 });
  }

  const checklist = getChecklist(token);

  if (!checklist) {
    return NextResponse.json(
      {
        error:
          "Checklist not found. Your session may have expired, or the email has not been captured yet.",
      },
      { status: 404 }
    );
  }

  return NextResponse.json({ checklist });
}
