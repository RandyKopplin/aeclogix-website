/**
 * POST /api/rfp/extract
 *
 * Accepts uploaded PDF/DOCX or pasted text. Extracts a structured checklist
 * via Claude with forced tool_use. Stores result server-side and returns a
 * short-lived token plus a preview (counts + first item per section).
 *
 * Required env var: ANTHROPIC_API_KEY
 */

import { NextRequest, NextResponse } from "next/server";
import { rateLimit } from "@/lib/rate-limit";
import { extractRFPChecklist } from "@/lib/claude";
import { storeChecklist } from "@/lib/session-store";
import { parsePDF, parseDocx, truncateText } from "@/lib/parse-file";

export const runtime = "nodejs";
export const maxDuration = 300;

const MAX_TEXT_BYTES = 500_000;

function getIP(req: NextRequest): string {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    req.headers.get("x-real-ip") ??
    "unknown"
  );
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  const ip = getIP(req);
  if (!rateLimit(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a minute before trying again." },
      { status: 429 }
    );
  }

  let rfpText = "";

  try {
    const contentType = req.headers.get("content-type") ?? "";

    if (contentType.includes("multipart/form-data")) {
      const form = await req.formData();
      const file = form.get("file");
      const pastedText = form.get("text");

      if (file && file instanceof File) {
        const buffer = Buffer.from(await file.arrayBuffer());
        const name = file.name.toLowerCase();

        if (name.endsWith(".pdf")) {
          rfpText = await parsePDF(buffer);
        } else if (name.endsWith(".docx") || name.endsWith(".doc")) {
          rfpText = await parseDocx(buffer);
        } else {
          return NextResponse.json(
            { error: "Unsupported file type. Upload a PDF or Word document." },
            { status: 400 }
          );
        }
      } else if (pastedText && typeof pastedText === "string") {
        rfpText = truncateText(pastedText);
      } else {
        return NextResponse.json(
          { error: "No file or text provided." },
          { status: 400 }
        );
      }
    } else {
      const body = await req.json();
      if (!body?.text || typeof body.text !== "string") {
        return NextResponse.json(
          { error: "Provide { text: string } in the request body." },
          { status: 400 }
        );
      }
      if (Buffer.byteLength(body.text, "utf8") > MAX_TEXT_BYTES) {
        return NextResponse.json(
          { error: "Text exceeds the 500 KB limit. Upload a file instead." },
          { status: 413 }
        );
      }
      rfpText = truncateText(body.text);
    }

    if (rfpText.trim().length < 100) {
      return NextResponse.json(
        { error: "The document appears to be too short or empty to analyze." },
        { status: 400 }
      );
    }

    const checklist = await extractRFPChecklist(rfpText);
    const token = storeChecklist(checklist);

    const preview = {
      submissionCount: checklist.submissionRequirements.length,
      scopeCount: checklist.scopeRequirements.length,
      hiddenCount: checklist.hiddenRequirements.length,
      submissionSample: checklist.submissionRequirements[0]?.item,
      scopeSample: checklist.scopeRequirements[0]?.item,
    };

    return NextResponse.json({ token, projectInfo: checklist.projectInfo, preview });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unexpected error";
    console.error("[rfp/extract] Error:", message);

    if (message.includes("ANTHROPIC_API_KEY")) {
      return NextResponse.json(
        { error: "Service configuration error. Please contact support." },
        { status: 503 }
      );
    }

    if (message.includes("file") || message.includes("parse")) {
      return NextResponse.json(
        {
          error:
            "Could not read the uploaded document. Try a different file or paste the text instead.",
        },
        { status: 422 }
      );
    }

    return NextResponse.json(
      { error: "Analysis failed. Please try again." },
      { status: 500 }
    );
  }
}
