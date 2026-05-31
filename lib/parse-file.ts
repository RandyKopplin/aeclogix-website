/**
 * Server-side file parsing for PDF and Word documents.
 * Returns extracted plain text.
 */

const MAX_CHARS = 150_000; // ~37k tokens

export async function parsePDF(buffer: Buffer): Promise<string> {
  // pdf-parse ships as CJS. Import inside the function to avoid build-time
  // test-data path resolution errors that affect some Next.js 14 builds.
  const pdfParse = require("pdf-parse") as (buf: Buffer) => Promise<{ text: string }>; // required CJS import
  const result = await pdfParse(buffer);
  return result.text.slice(0, MAX_CHARS);
}

export async function parseDocx(buffer: Buffer): Promise<string> {
  const mammoth = await import("mammoth");
  const result = await mammoth.extractRawText({ buffer });
  return result.value.slice(0, MAX_CHARS);
}

export function truncateText(text: string): string {
  return text.slice(0, MAX_CHARS);
}
