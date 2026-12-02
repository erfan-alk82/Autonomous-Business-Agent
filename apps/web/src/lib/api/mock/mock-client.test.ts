import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError, type ApiClient } from "../client";

const START = Date.parse("2026-12-02T12:00:00Z");
// Longer than the mock's maximum simulated latency.
const LATENCY_MS = 1_000;

let client: ApiClient;

/** Resolves a mock call by advancing fake time past its simulated latency. */
async function settle<T>(promise: Promise<T>): Promise<T> {
  await vi.advanceTimersByTimeAsync(LATENCY_MS);
  return promise;
}

async function settleError(promise: Promise<unknown>): Promise<ApiError> {
  // Attach the handler before advancing time so the rejection is never unhandled.
  const caught = promise.then(
    () => {
      throw new Error("Expected the call to fail");
    },
    (error: unknown) => error,
  );
  await vi.advanceTimersByTimeAsync(LATENCY_MS);
  const error = await caught;
  // resetModules gives each test its own ApiError class, so match by shape, not instanceof.
  expect(error).toMatchObject({ name: "ApiError" });
  return error as ApiError;
}

beforeEach(async () => {
  vi.useFakeTimers();
  vi.setSystemTime(START);
  // Fresh module = fresh in-memory database for every test.
  vi.resetModules();
  ({ mockApiClient: client } = await import("./mock-client"));
});

afterEach(() => {
  vi.useRealTimers();
});

describe("mock API client", () => {
  it("returns schema-valid workflows sorted newest first", async () => {
    const workflows = await settle(client.listWorkflows());

    expect(workflows.length).toBeGreaterThan(0);
    const created = workflows.map((workflow) => Date.parse(workflow.createdAt));
    expect(created).toEqual([...created].sort((a, b) => b - a));
  });

  it("raises a 404 ApiError for an unknown workflow", async () => {
    const error = await settleError(client.getWorkflow("wf-missing"));

    expect(error.status).toBe(404);
  });

  it("resumes the workflow after an approval and records the decision", async () => {
    const approved = await settle(client.approve("ap-207", "Checked wording"));

    expect(approved.status).toBe("approved");
    expect(approved.decisionNote).toBe("Checked wording");
    const workflow = await settle(client.getWorkflow("wf-1042"));
    expect(workflow.status).toBe("running");
    const audit = await settle(client.listAuditEvents("wf-1042"));
    expect(audit.some((event) => event.message === "Approved: Send re-engagement emails")).toBe(true);
  });

  it("completes the workflow and compiles a report once approved steps finish", async () => {
    await settle(client.approve("ap-207", ""));
    await vi.advanceTimersByTimeAsync(10_000);

    const workflow = await settle(client.getWorkflow("wf-1042"));
    expect(workflow.status).toBe("completed");
    expect(workflow.reportId).not.toBeNull();
    const report = await settle(client.getReport(workflow.reportId ?? ""));
    expect(report.workflowId).toBe("wf-1042");
  });

  it("refuses a second decision on the same request with a 409", async () => {
    await settle(client.reject("ap-206", ""));

    const error = await settleError(client.approve("ap-206", ""));

    expect(error.status).toBe(409);
  });

  it("stops the workflow on rejection and restores it on undo", async () => {
    await settle(client.reject("ap-206", "Not this month"));
    expect((await settle(client.getWorkflow("wf-1041"))).status).toBe("rejected");

    const restored = await settle(client.undoReject("ap-206"));

    expect(restored.status).toBe("pending");
    expect((await settle(client.getWorkflow("wf-1041"))).status).toBe("awaiting_approval");
  });

  it("does not allow undo after the undo window has passed", async () => {
    await settle(client.reject("ap-206", ""));
    await vi.advanceTimersByTimeAsync(20_000);

    const error = await settleError(client.undoReject("ap-206"));

    expect(error.status).toBe(409);
  });

  it("auto-rejects approvals after the 15 minute timeout", async () => {
    // Load the seed at START so its deadlines are fixed, then jump past them.
    await settle(client.listApprovals());
    vi.setSystemTime(START + 16 * 60_000);

    const approvals = await settle(client.listApprovals());

    expect(approvals.find((approval) => approval.id === "ap-207")?.status).toBe("expired");
    expect((await settle(client.getWorkflow("wf-1042"))).status).toBe("rejected");
  });

  it("plans a new task, runs safe steps, then pauses at the sensitive step", async () => {
    const created = await settle(
      client.createTask({ request: "Summarize last month's sales by region", timeframe: "30d" }),
    );
    expect(created.status).toBe("planning");

    await vi.advanceTimersByTimeAsync(15_000);

    const workflow = await settle(client.getWorkflow(created.id));
    expect(workflow.status).toBe("awaiting_approval");
    expect(workflow.steps.map((step) => step.status)).toEqual([
      "completed",
      "completed",
      "completed",
      "awaiting_approval",
      "pending",
    ]);
    const approvals = await settle(client.listApprovals());
    expect(approvals.some((approval) => approval.workflowId === created.id && approval.status === "pending")).toBe(true);
  });

  it("counts pending approvals and active workflows in the summary", async () => {
    const summary = await settle(client.getDashboardSummary());

    expect(summary.pendingApprovals).toBe(2);
    expect(summary.activeWorkflows).toBe(3);
  });
});
