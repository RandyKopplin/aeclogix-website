import Anthropic from "@anthropic-ai/sdk";
import { RFPChecklist, RFPChecklistSchema } from "./schema";

const MODEL = process.env.CLAUDE_MODEL ?? "claude-sonnet-4-6";

let _client: Anthropic | null = null;
function getClient(): Anthropic {
  if (!_client) {
    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      throw new Error("ANTHROPIC_API_KEY is not set");
    }
    _client = new Anthropic({ apiKey });
  }
  return _client;
}

// Static system prompt eligible for prompt caching
const SYSTEM_PROMPT = `You are an expert AEC (architecture, engineering, and construction) project manager with deep knowledge of RFP processes, construction law, insurance requirements, compliance obligations, and subcontractor management.

Your task: analyze RFP documents and extract a structured, actionable checklist that helps architects and commercial general contractors respond successfully and avoid costly oversights.

Be precise and specific. Extract real requirements, do not fabricate items that are not present in the document. For hidden requirements, surface only items that a reader could genuinely miss on first pass (licensing, insurance minimums, bonding, MWBE/DBE participation goals, prevailing wage, Davis-Bacon, liquidated damages, retainage terms, pre-bid meeting attendance requirements, addenda acknowledgment, notarization, certification expiry windows, etc.).

Priority definitions:
- high: must-have for a compliant submission or project execution; failure disqualifies the bid or causes breach
- medium: important but the bid is not automatically disqualified without it; affects scoring or risk
- low: informational or nice-to-have; worth noting but low consequence if overlooked

Always return valid JSON matching the exact tool schema. Do not add commentary outside the JSON.`;

const TOOL_DEFINITION: Anthropic.Tool = {
  name: "extract_rfp_checklist",
  description:
    "Extract a structured checklist from an RFP document. Call this tool once with all extracted information.",
  input_schema: {
    type: "object" as const,
    properties: {
      projectInfo: {
        type: "object",
        description: "High-level project metadata",
        properties: {
          name: { type: ["string", "null"], description: "Project name or title" },
          location: { type: ["string", "null"], description: "Project location or address" },
          budget: { type: ["string", "null"], description: "Stated budget or cost estimate" },
          deadline: { type: ["string", "null"], description: "Submission deadline or key date" },
        },
        required: ["name", "location", "budget", "deadline"],
      },
      submissionRequirements: {
        type: "array",
        description: "Items required to submit a compliant proposal",
        items: {
          type: "object",
          properties: {
            item: { type: "string", description: "Specific submission requirement" },
            priority: { type: "string", enum: ["high", "medium", "low"] },
          },
          required: ["item", "priority"],
        },
      },
      scopeRequirements: {
        type: "array",
        description: "Technical scope, deliverables, and performance requirements",
        items: {
          type: "object",
          properties: {
            item: { type: "string", description: "Specific scope or technical requirement" },
            priority: { type: "string", enum: ["high", "medium", "low"] },
          },
          required: ["item", "priority"],
        },
      },
      hiddenRequirements: {
        type: "array",
        description:
          "Easily-missed requirements: insurance minimums, licensing, bonding, certifications, compliance mandates, MWBE/DBE goals, prevailing wage, etc.",
        items: {
          type: "object",
          properties: {
            item: { type: "string", description: "The specific hidden requirement" },
            priority: { type: "string", enum: ["high", "medium", "low"] },
            why: {
              type: "string",
              description:
                "One sentence explaining why this is easily missed and why it matters",
            },
          },
          required: ["item", "priority", "why"],
        },
      },
    },
    required: [
      "projectInfo",
      "submissionRequirements",
      "scopeRequirements",
      "hiddenRequirements",
    ],
  },
};

export async function extractRFPChecklist(rfpText: string): Promise<RFPChecklist> {
  const client = getClient();

  const response = await client.messages.create({
    model: MODEL,
    max_tokens: 4096,
    system: [
      {
        type: "text",
        text: SYSTEM_PROMPT,
        cache_control: { type: "ephemeral" },
      },
    ],
    tools: [TOOL_DEFINITION],
    tool_choice: { type: "tool", name: "extract_rfp_checklist" },
    messages: [
      {
        role: "user",
        content: `Please analyze the following RFP document and extract the structured checklist:\n\n${rfpText}`,
      },
    ],
  });

  const toolUse = response.content.find((b) => b.type === "tool_use");
  if (!toolUse || toolUse.type !== "tool_use") {
    throw new Error("Claude did not return a tool_use block");
  }

  const parsed = RFPChecklistSchema.safeParse(toolUse.input);
  if (!parsed.success) {
    throw new Error(`Schema validation failed: ${parsed.error.message}`);
  }

  return parsed.data;
}
