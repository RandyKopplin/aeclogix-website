import { z } from "zod";

export const PrioritySchema = z.enum(["high", "medium", "low"]);
export type Priority = z.infer<typeof PrioritySchema>;

export const ChecklistItemSchema = z.object({
  item: z.string(),
  priority: PrioritySchema,
});
export type ChecklistItem = z.infer<typeof ChecklistItemSchema>;

export const HiddenRequirementSchema = z.object({
  item: z.string(),
  priority: PrioritySchema,
  why: z.string(),
});
export type HiddenRequirement = z.infer<typeof HiddenRequirementSchema>;

export const ProjectInfoSchema = z.object({
  name: z.string().nullable(),
  location: z.string().nullable(),
  budget: z.string().nullable(),
  deadline: z.string().nullable(),
});
export type ProjectInfo = z.infer<typeof ProjectInfoSchema>;

export const RFPChecklistSchema = z.object({
  projectInfo: ProjectInfoSchema,
  submissionRequirements: z.array(ChecklistItemSchema),
  scopeRequirements: z.array(ChecklistItemSchema),
  hiddenRequirements: z.array(HiddenRequirementSchema),
});
export type RFPChecklist = z.infer<typeof RFPChecklistSchema>;

// What /api/rfp/extract returns before email capture
export const ExtractPreviewSchema = z.object({
  token: z.string(),
  projectInfo: ProjectInfoSchema,
  preview: z.object({
    submissionCount: z.number(),
    scopeCount: z.number(),
    hiddenCount: z.number(),
    submissionSample: z.string().optional(),
    scopeSample: z.string().optional(),
  }),
});
export type ExtractPreview = z.infer<typeof ExtractPreviewSchema>;
