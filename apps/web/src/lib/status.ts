import type { BadgeTone } from "@/components/ui/badge";
import type { ApprovalStatus, RiskLevel, StepStatus, WorkflowStatus } from "./api/schemas";

type StatusMeta = {
  label: string;
  tone: BadgeTone;
  /** In-progress states get an animated dot. */
  isLive?: boolean;
};

/** One source of truth for how each state is named and colored in the UI. */
export const WORKFLOW_STATUS: Record<WorkflowStatus, StatusMeta> = {
  planning: { label: "Planning", tone: "pending", isLive: true },
  awaiting_approval: { label: "Needs approval", tone: "accent" },
  running: { label: "Running", tone: "info", isLive: true },
  completed: { label: "Completed", tone: "ok" },
  failed: { label: "Failed", tone: "danger" },
  rejected: { label: "Stopped", tone: "neutral" },
};

export const STEP_STATUS: Record<StepStatus, StatusMeta> = {
  pending: { label: "Queued", tone: "neutral" },
  awaiting_approval: { label: "Needs approval", tone: "accent" },
  running: { label: "Running", tone: "info", isLive: true },
  completed: { label: "Done", tone: "ok" },
  failed: { label: "Failed", tone: "danger" },
  skipped: { label: "Skipped", tone: "neutral" },
};

export const APPROVAL_STATUS: Record<ApprovalStatus, StatusMeta> = {
  pending: { label: "Waiting for you", tone: "accent" },
  approved: { label: "Approved", tone: "ok" },
  rejected: { label: "Rejected", tone: "neutral" },
  expired: { label: "Expired", tone: "danger" },
};

export const RISK_LEVEL: Record<RiskLevel, StatusMeta & { description: string }> = {
  safe: { label: "Safe", tone: "ok", description: "Read-only; runs automatically" },
  sensitive: { label: "Sensitive", tone: "accent", description: "Changes data or contacts people; needs your approval" },
  dangerous: { label: "Dangerous", tone: "danger", description: "Blocked by policy; never runs" },
};
