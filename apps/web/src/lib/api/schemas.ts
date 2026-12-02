import { z } from "zod";

/**
 * Wire contracts for the Core API. Every response is parsed with these
 * schemas at the client boundary, so UI code only ever sees validated data.
 * Field names mirror the entities in docs/architecture/system-components.md.
 */

const isoDateTime = z.iso.datetime({ offset: true });

export const riskLevelSchema = z.enum(["safe", "sensitive", "dangerous"]);
export type RiskLevel = z.infer<typeof riskLevelSchema>;

export const workflowStatusSchema = z.enum([
  "planning",
  "awaiting_approval",
  "running",
  "completed",
  "failed",
  "rejected",
]);
export type WorkflowStatus = z.infer<typeof workflowStatusSchema>;

export const stepStatusSchema = z.enum([
  "pending",
  "awaiting_approval",
  "running",
  "completed",
  "failed",
  "skipped",
]);
export type StepStatus = z.infer<typeof stepStatusSchema>;

export const planStepSchema = z.object({
  id: z.string(),
  order: z.number().int().positive(),
  title: z.string(),
  tool: z.string(),
  riskLevel: riskLevelSchema,
  status: stepStatusSchema,
  output: z.string().nullable(),
});
export type PlanStep = z.infer<typeof planStepSchema>;

export const workflowSchema = z.object({
  id: z.string(),
  title: z.string(),
  request: z.string(),
  status: workflowStatusSchema,
  requestedBy: z.string(),
  createdAt: isoDateTime,
  updatedAt: isoDateTime,
  steps: z.array(planStepSchema),
  reportId: z.string().nullable(),
});
export type Workflow = z.infer<typeof workflowSchema>;

export const approvalStatusSchema = z.enum(["pending", "approved", "rejected", "expired"]);
export type ApprovalStatus = z.infer<typeof approvalStatusSchema>;

export const approvalRequestSchema = z.object({
  id: z.string(),
  workflowId: z.string(),
  workflowTitle: z.string(),
  stepId: z.string(),
  action: z.string(),
  reason: z.string(),
  riskLevel: riskLevelSchema,
  rollbackPlan: z.string(),
  affectedCount: z.number().int().nonnegative(),
  affectedLabel: z.string(),
  preview: z.array(z.string()),
  status: approvalStatusSchema,
  requestedAt: isoDateTime,
  expiresAt: isoDateTime,
  decidedAt: isoDateTime.nullable(),
  decidedBy: z.string().nullable(),
  decisionNote: z.string().nullable(),
});
export type ApprovalRequest = z.infer<typeof approvalRequestSchema>;

export const reportSchema = z.object({
  id: z.string(),
  workflowId: z.string(),
  title: z.string(),
  summary: z.string(),
  createdAt: isoDateTime,
  metrics: z.array(
    z.object({
      label: z.string(),
      value: z.string(),
      change: z.string().nullable(),
      trend: z.enum(["up", "down", "flat"]),
    }),
  ),
  findings: z.array(z.object({ title: z.string(), detail: z.string(), evidence: z.string() })),
  recommendations: z.array(z.string()),
});
export type Report = z.infer<typeof reportSchema>;

export const auditEventSchema = z.object({
  id: z.string(),
  workflowId: z.string(),
  at: isoDateTime,
  actor: z.enum(["agent", "user", "system"]),
  message: z.string(),
});
export type AuditEvent = z.infer<typeof auditEventSchema>;

export const dashboardSummarySchema = z.object({
  activeWorkflows: z.number().int().nonnegative(),
  pendingApprovals: z.number().int().nonnegative(),
  completedThisWeek: z.number().int().nonnegative(),
  failedThisWeek: z.number().int().nonnegative(),
});
export type DashboardSummary = z.infer<typeof dashboardSummarySchema>;

/** Request body for submitting a new business task. */
export const createTaskSchema = z.object({
  request: z
    .string()
    .trim()
    .min(20, "Describe the task in at least 20 characters so the agent can plan it")
    .max(2000, "Keep the request under 2,000 characters"),
  timeframe: z.enum(["7d", "30d", "90d"]),
});
export type CreateTaskInput = z.infer<typeof createTaskSchema>;

export const decisionNoteSchema = z
  .string()
  .trim()
  .max(500, "Keep the note under 500 characters");
