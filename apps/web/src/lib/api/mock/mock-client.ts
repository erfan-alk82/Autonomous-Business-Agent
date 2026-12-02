import { ApiError, type ApiClient } from "../client";
import {
  approvalRequestSchema,
  auditEventSchema,
  dashboardSummarySchema,
  reportSchema,
  workflowSchema,
  type ApprovalRequest,
  type AuditEvent,
  type CreateTaskInput,
  type PlanStep,
  type Workflow,
} from "../schemas";
import { APPROVAL_TIMEOUT_MS, DEMO_USER, buildSteps, createSeed, type MockDb } from "./seed";

/**
 * In-memory stand-in for the Rust Core API. It mimics the real lifecycle:
 * plans are proposals, safe steps run automatically, sensitive steps pause
 * for a human decision, and unanswered approvals auto-reject after 15 minutes.
 * State lives for the browser session only.
 */

const MIN_LATENCY_MS = 250;
const LATENCY_JITTER_MS = 450;
const PLANNING_DELAY_MS = 2_500;
const STEP_DURATION_MS = 1_800;
const UNDO_WINDOW_MS = 15_000;
const WEEK_MS = 7 * 24 * 60 * 60_000;

let db: MockDb | null = null;
let nextWorkflowNumber = 1043;
let nextEventNumber = 100;

function getDb(): MockDb {
  db ??= createSeed(Date.now());
  return db;
}

function setDb(update: (current: MockDb) => MockDb): void {
  db = update(getDb());
}

// Network delay makes loading states visible in the preview; tests skip it.
const SIMULATE_LATENCY = process.env.NODE_ENV !== "test";

function latency(): Promise<void> {
  if (!SIMULATE_LATENCY) return Promise.resolve();
  return new Promise((resolve) => setTimeout(resolve, MIN_LATENCY_MS + Math.random() * LATENCY_JITTER_MS));
}

const nowIso = () => new Date().toISOString();

function findWorkflow(id: string): Workflow {
  const workflow = getDb().workflows.find((item) => item.id === id);
  if (!workflow) throw new ApiError(404, `Workflow ${id} was not found`);
  return workflow;
}

function findApproval(id: string): ApprovalRequest {
  const approval = getDb().approvals.find((item) => item.id === id);
  if (!approval) throw new ApiError(404, `Approval ${id} was not found`);
  return approval;
}

function updateWorkflow(id: string, change: (workflow: Workflow) => Partial<Workflow>): void {
  setDb((current) => ({
    ...current,
    workflows: current.workflows.map((item) =>
      item.id === id ? { ...item, ...change(item), updatedAt: nowIso() } : item,
    ),
  }));
}

function updateStep(workflowId: string, stepId: string, change: Partial<PlanStep>): void {
  updateWorkflow(workflowId, (workflow) => ({
    steps: workflow.steps.map((step) => (step.id === stepId ? { ...step, ...change } : step)),
  }));
}

function updateApproval(id: string, change: Partial<ApprovalRequest>): ApprovalRequest {
  setDb((current) => ({
    ...current,
    approvals: current.approvals.map((item) => (item.id === id ? { ...item, ...change } : item)),
  }));
  return findApproval(id);
}

function recordEvent(workflowId: string, actor: AuditEvent["actor"], message: string): void {
  nextEventNumber += 1;
  const event: AuditEvent = { id: `ev-${nextEventNumber}`, workflowId, at: nowIso(), actor, message };
  setDb((current) => ({ ...current, audit: [...current.audit, event] }));
}

/** Auto-rejects approvals that passed their deadline (safety-hitl rule). */
function expireOverdueApprovals(): void {
  const now = Date.now();
  const overdue = getDb().approvals.filter(
    (approval) => approval.status === "pending" && Date.parse(approval.expiresAt) <= now,
  );
  for (const approval of overdue) {
    updateApproval(approval.id, { status: "expired", decidedAt: approval.expiresAt, decidedBy: "System" });
    updateStep(approval.workflowId, approval.stepId, { status: "skipped" });
    updateWorkflow(approval.workflowId, () => ({ status: "rejected" }));
    recordEvent(approval.workflowId, "system", `Approval expired after 15 minutes; "${approval.action}" was not run`);
  }
}

function runRemainingSteps(workflowId: string): void {
  const nextStep = findWorkflow(workflowId).steps.find((step) => step.status === "pending");
  if (!nextStep) {
    finishWorkflow(workflowId);
    return;
  }
  if (nextStep.riskLevel !== "safe") {
    requestApproval(workflowId, nextStep);
    return;
  }
  updateStep(workflowId, nextStep.id, { status: "running" });
  setTimeout(() => {
    updateStep(workflowId, nextStep.id, { status: "completed", output: "Completed with mock data" });
    recordEvent(workflowId, "agent", `${nextStep.tool} completed: ${nextStep.title}`);
    runRemainingSteps(workflowId);
  }, STEP_DURATION_MS);
}

function requestApproval(workflowId: string, step: PlanStep): void {
  const workflow = findWorkflow(workflowId);
  const requestedAt = Date.now();
  const approval: ApprovalRequest = {
    id: `ap-${workflowId.replace("wf-", "")}`,
    workflowId,
    workflowTitle: workflow.title,
    stepId: step.id,
    action: step.title,
    reason: "The plan's findings are ready to share. Sending them keeps the team aligned on next steps.",
    riskLevel: step.riskLevel,
    rollbackPlan: "Emails cannot be recalled once sent. A correction can be sent to the same recipients.",
    affectedCount: 9,
    affectedLabel: "team members",
    preview: ["Sales leadership", "Regional managers"],
    status: "pending",
    requestedAt: new Date(requestedAt).toISOString(),
    expiresAt: new Date(requestedAt + APPROVAL_TIMEOUT_MS).toISOString(),
    decidedAt: null,
    decidedBy: null,
    decisionNote: null,
  };
  setDb((current) => ({ ...current, approvals: [approval, ...current.approvals] }));
  updateStep(workflowId, step.id, { status: "awaiting_approval" });
  updateWorkflow(workflowId, () => ({ status: "awaiting_approval" }));
  recordEvent(workflowId, "system", `Paused for approval: ${step.title}`);
}

function finishWorkflow(workflowId: string): void {
  const workflow = findWorkflow(workflowId);
  const reportId = `rep-${workflowId.replace("wf-", "")}`;
  const report = reportSchema.parse({
    id: reportId,
    workflowId,
    title: workflow.title,
    summary:
      "Generated from mock data for this preview. In the real product this report is compiled by the AI service and every figure links to the tool call that produced it.",
    createdAt: nowIso(),
    metrics: [
      { label: "Steps completed", value: String(workflow.steps.length), change: null, trend: "flat" },
      { label: "Human decisions", value: "1", change: null, trend: "flat" },
    ],
    findings: workflow.steps
      .filter((step) => step.output)
      .map((step) => ({ title: step.title, detail: step.output ?? "", evidence: step.tool })),
    recommendations: ["Review the findings with the team and decide on follow-up actions."],
  });
  setDb((current) => ({ ...current, reports: [report, ...current.reports] }));
  updateWorkflow(workflowId, () => ({ status: "completed", reportId }));
  recordEvent(workflowId, "system", "Workflow completed; report compiled");
}

function titleFromRequest(request: string): string {
  const MAX_TITLE_LENGTH = 60;
  const firstSentence = request.split(/[.!?\n]/)[0]?.trim() ?? request;
  return firstSentence.length > MAX_TITLE_LENGTH
    ? `${firstSentence.slice(0, MAX_TITLE_LENGTH - 1).trimEnd()}…`
    : firstSentence;
}

const TIMEFRAME_LABEL: Record<CreateTaskInput["timeframe"], string> = {
  "7d": "last 7 days",
  "30d": "last 30 days",
  "90d": "last 90 days",
};

export const mockApiClient: ApiClient = {
  async getDashboardSummary() {
    await latency();
    expireOverdueApprovals();
    const { workflows, approvals } = getDb();
    const weekAgo = Date.now() - WEEK_MS;
    const thisWeek = workflows.filter((item) => Date.parse(item.updatedAt) >= weekAgo);
    return dashboardSummarySchema.parse({
      activeWorkflows: workflows.filter((item) => ["planning", "running", "awaiting_approval"].includes(item.status)).length,
      pendingApprovals: approvals.filter((item) => item.status === "pending").length,
      completedThisWeek: thisWeek.filter((item) => item.status === "completed").length,
      failedThisWeek: thisWeek.filter((item) => item.status === "failed").length,
    });
  },

  async listWorkflows() {
    await latency();
    expireOverdueApprovals();
    const sorted = [...getDb().workflows].sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
    return workflowSchema.array().parse(sorted);
  },

  async getWorkflow(id) {
    await latency();
    expireOverdueApprovals();
    return workflowSchema.parse(findWorkflow(id));
  },

  async listAuditEvents(workflowId) {
    await latency();
    const events = getDb()
      .audit.filter((event) => event.workflowId === workflowId)
      .sort((a, b) => Date.parse(b.at) - Date.parse(a.at));
    return auditEventSchema.array().parse(events);
  },

  async createTask(input) {
    await latency();
    nextWorkflowNumber += 1;
    const id = `wf-${nextWorkflowNumber}`;
    const workflow: Workflow = {
      id,
      title: titleFromRequest(input.request),
      request: input.request,
      status: "planning",
      requestedBy: DEMO_USER,
      createdAt: nowIso(),
      updatedAt: nowIso(),
      steps: [],
      reportId: null,
    };
    setDb((current) => ({ ...current, workflows: [workflow, ...current.workflows] }));
    recordEvent(id, "user", "Task submitted");

    setTimeout(() => {
      const period = TIMEFRAME_LABEL[input.timeframe];
      updateWorkflow(id, () => ({
        status: "running",
        steps: buildSteps(id, [
          [`Retrieve business data for the ${period}`, "business_db.query", "safe", "pending"],
          ["Analyze trends and anomalies", "analytics.compare", "safe", "pending"],
          ["Draft findings and recommendations", "llm.analyze", "safe", "pending"],
          ["Email the summary to the sales team", "email.send", "sensitive", "pending"],
          ["Compile report with evidence", "report.compile", "safe", "pending"],
        ]),
      }));
      recordEvent(id, "agent", "Plan proposed with 5 steps (1 sensitive)");
      recordEvent(id, "system", "Plan validated by policy engine");
      runRemainingSteps(id);
    }, PLANNING_DELAY_MS);

    return workflowSchema.parse(findWorkflow(id));
  },

  async listApprovals() {
    await latency();
    expireOverdueApprovals();
    const sorted = [...getDb().approvals].sort((a, b) => Date.parse(b.requestedAt) - Date.parse(a.requestedAt));
    return approvalRequestSchema.array().parse(sorted);
  },

  async approve(id, note) {
    await latency();
    expireOverdueApprovals();
    const approval = findApproval(id);
    if (approval.status !== "pending") {
      throw new ApiError(409, `This request was already ${approval.status}. Refresh to see its current state.`);
    }
    const updated = updateApproval(id, {
      status: "approved",
      decidedAt: nowIso(),
      decidedBy: DEMO_USER,
      decisionNote: note || null,
    });
    recordEvent(approval.workflowId, "user", `Approved: ${approval.action}`);
    updateWorkflow(approval.workflowId, () => ({ status: "running" }));
    updateStep(approval.workflowId, approval.stepId, { status: "running" });
    setTimeout(() => {
      updateStep(approval.workflowId, approval.stepId, { status: "completed", output: "Executed after approval" });
      recordEvent(approval.workflowId, "agent", `${approval.action} completed`);
      runRemainingSteps(approval.workflowId);
    }, STEP_DURATION_MS);
    return approvalRequestSchema.parse(updated);
  },

  async reject(id, note) {
    await latency();
    expireOverdueApprovals();
    const approval = findApproval(id);
    if (approval.status !== "pending") {
      throw new ApiError(409, `This request was already ${approval.status}. Refresh to see its current state.`);
    }
    const updated = updateApproval(id, {
      status: "rejected",
      decidedAt: nowIso(),
      decidedBy: DEMO_USER,
      decisionNote: note || null,
    });
    updateStep(approval.workflowId, approval.stepId, { status: "skipped" });
    updateWorkflow(approval.workflowId, () => ({ status: "rejected" }));
    recordEvent(approval.workflowId, "user", `Rejected: ${approval.action}`);
    return approvalRequestSchema.parse(updated);
  },

  async undoReject(id) {
    await latency();
    const approval = findApproval(id);
    const decidedAt = approval.decidedAt ? Date.parse(approval.decidedAt) : 0;
    const isUndoable =
      approval.status === "rejected" &&
      Date.now() - decidedAt <= UNDO_WINDOW_MS &&
      Date.parse(approval.expiresAt) > Date.now();
    if (!isUndoable) throw new ApiError(409, "This rejection can no longer be undone");
    const restored = updateApproval(id, { status: "pending", decidedAt: null, decidedBy: null, decisionNote: null });
    updateStep(approval.workflowId, approval.stepId, { status: "awaiting_approval" });
    updateWorkflow(approval.workflowId, () => ({ status: "awaiting_approval" }));
    recordEvent(approval.workflowId, "user", `Rejection undone: ${approval.action}`);
    return approvalRequestSchema.parse(restored);
  },

  async listReports() {
    await latency();
    const sorted = [...getDb().reports].sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
    return reportSchema.array().parse(sorted);
  },

  async getReport(id) {
    await latency();
    const report = getDb().reports.find((item) => item.id === id);
    if (!report) throw new ApiError(404, `Report ${id} was not found`);
    return reportSchema.parse(report);
  },
};
