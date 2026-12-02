import { Badge } from "@/components/ui/badge";
import type { ApprovalStatus, RiskLevel, StepStatus, WorkflowStatus } from "@/lib/api/schemas";
import { APPROVAL_STATUS, RISK_LEVEL, STEP_STATUS, WORKFLOW_STATUS } from "@/lib/status";

export function WorkflowStatusBadge({ status }: { status: WorkflowStatus }) {
  const meta = WORKFLOW_STATUS[status];
  return (
    <Badge tone={meta.tone} dot={meta.isLive ? "pulse" : "static"}>
      {meta.label}
    </Badge>
  );
}

export function StepStatusBadge({ status }: { status: StepStatus }) {
  const meta = STEP_STATUS[status];
  return (
    <Badge tone={meta.tone} dot={meta.isLive ? "pulse" : undefined}>
      {meta.label}
    </Badge>
  );
}

export function ApprovalStatusBadge({ status }: { status: ApprovalStatus }) {
  const meta = APPROVAL_STATUS[status];
  return (
    <Badge tone={meta.tone} dot={status === "pending" ? "pulse" : "static"}>
      {meta.label}
    </Badge>
  );
}

export function RiskBadge({ level }: { level: RiskLevel }) {
  const meta = RISK_LEVEL[level];
  return (
    <span title={meta.description}>
      <Badge tone={meta.tone}>{meta.label}</Badge>
    </span>
  );
}
