import type {
  ApprovalRequest,
  AuditEvent,
  CreateTaskInput,
  DashboardSummary,
  Report,
  Workflow,
} from "./schemas";

/** Error raised by any ApiClient implementation; `status` follows HTTP semantics. */
export class ApiError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

export function isNotFound(error: unknown): boolean {
  return error instanceof ApiError && error.status === 404;
}

/**
 * Contract between the UI and the Core API (Rust). Pages depend only on this
 * interface, so the mock below can be replaced by an HTTP client without
 * touching UI code.
 */
export interface ApiClient {
  getDashboardSummary(): Promise<DashboardSummary>;
  listWorkflows(): Promise<Workflow[]>;
  getWorkflow(id: string): Promise<Workflow>;
  listAuditEvents(workflowId: string): Promise<AuditEvent[]>;
  createTask(input: CreateTaskInput): Promise<Workflow>;
  listApprovals(): Promise<ApprovalRequest[]>;
  approve(id: string, note: string): Promise<ApprovalRequest>;
  reject(id: string, note: string): Promise<ApprovalRequest>;
  undoReject(id: string): Promise<ApprovalRequest>;
  listReports(): Promise<Report[]>;
  getReport(id: string): Promise<Report>;
}
