/**
 * POST /api/rfp/export
 *
 * Generates a PDF, Markdown, or DOCX file from a checklist and streams it
 * back as a downloadable attachment.
 *
 * Body: { checklist: RFPChecklist, format: "pdf" | "markdown" | "docx" }
 */

import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { RFPChecklistSchema } from "@/lib/schema";
import { toMarkdown, toPDF, toDocx } from "@/lib/export";

export const runtime = "nodejs";
export const maxDuration = 30;

const ExportSchema = z.object({
  checklist: RFPChecklistSchema,
  format: z.enum(["pdf", "markdown", "docx"]),
});

export async function POST(req: NextRequest): Promise<Response> {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = ExportSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid checklist or format." },
      { status: 400 }
    );
  }

  const { checklist, format } = parsed.data;

  try {
    if (format === "markdown") {
      const md = toMarkdown(checklist);
      return new Response(md, {
        status: 200,
        headers: {
          "Content-Type": "text/markdown; charset=utf-8",
          "Content-Disposition": 'attachment; filename="rfp-checklist.md"',
        },
      });
    }

    if (format === "pdf") {
      const pdf = await toPDF(checklist);
      return new Response(pdf.buffer as ArrayBuffer, {
        status: 200,
        headers: {
          "Content-Type": "application/pdf",
          "Content-Disposition": 'attachment; filename="rfp-checklist.pdf"',
        },
      });
    }

    if (format === "docx") {
      const buf = await toDocx(checklist);
      return new Response(buf.buffer as ArrayBuffer, {
        status: 200,
        headers: {
          "Content-Type":
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
          "Content-Disposition": 'attachment; filename="rfp-checklist.docx"',
        },
      });
    }

    return NextResponse.json({ error: "Unsupported format." }, { status: 400 });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error("[rfp/export] Error:", message);
    return NextResponse.json(
      { error: "Export failed. Please try again." },
      { status: 500 }
    );
  }
}
