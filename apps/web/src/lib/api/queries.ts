"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { ApiClient } from "./client";
import { mockApiClient } from "./mock/mock-client";
import type { CreateTaskInput, Workflow } from "./schemas";

/**
 * The single place that picks the API implementation. Swap the mock for an
 * HTTP client once the Rust Core API exposes these endpoints.
 */
export const api: ApiClient = mockApiClient;

const LIVE_REFRESH_MS = 2_000;
const APPROVALS_REFRESH_MS = 15_000;

export const queryKeys = {
  all: ["aba"] as const,
  dashboard: () => [...queryKeys.all, "dashboard"] as const,
  workflows: () => [...queryKeys.all, "workflows"] as const,
  workflow: (id: string) => [...queryKeys.workflows(), id] as const,
  audit: (workflowId: string) => [...queryKeys.all, "audit", workflowId] as const,
  approvals: () => [...queryKeys.all, "approvals"] as const,
  reports: () => [...queryKeys.all, "reports"] as const,
  report: (id: string) => [...queryKeys.reports(), id] as const,
};

const isInFlight = (status: Workflow["status"]) => status === "planning" || status === "running";

export function useDashboardSummary() {
  return useQuery({ queryKey: queryKeys.dashboard(), queryFn: () => api.getDashboardSummary() });
}

export function useWorkflows() {
  return useQuery({
    queryKey: queryKeys.workflows(),
    queryFn: () => api.listWorkflows(),
    // Keep the list live while any workflow is still moving.
    refetchInterval: (query) =>
      query.state.data?.some((workflow) => isInFlight(workflow.status)) ? LIVE_REFRESH_MS : false,
  });
}

export function useWorkflow(id: string) {
  return useQuery({
    queryKey: queryKeys.workflow(id),
    queryFn: () => api.getWorkflow(id),
    refetchInterval: (query) => (query.state.data && isInFlight(query.state.data.status) ? LIVE_REFRESH_MS : false),
  });
}

export function useAuditEvents(workflowId: string, isLive: boolean) {
  return useQuery({
    queryKey: queryKeys.audit(workflowId),
    queryFn: () => api.listAuditEvents(workflowId),
    refetchInterval: isLive ? LIVE_REFRESH_MS : false,
  });
}

export function useApprovals() {
  return useQuery({
    queryKey: queryKeys.approvals(),
    queryFn: () => api.listApprovals(),
    refetchInterval: APPROVALS_REFRESH_MS,
  });
}

export function useReports() {
  return useQuery({ queryKey: queryKeys.reports(), queryFn: () => api.listReports() });
}

export function useReport(id: string) {
  return useQuery({ queryKey: queryKeys.report(id), queryFn: () => api.getReport(id) });
}

/** Decisions and new tasks touch workflows, approvals and counts at once. */
function useInvalidateAll() {
  const queryClient = useQueryClient();
  return () => queryClient.invalidateQueries({ queryKey: queryKeys.all });
}

export function useCreateTask() {
  const invalidateAll = useInvalidateAll();
  return useMutation({
    mutationFn: (input: CreateTaskInput) => api.createTask(input),
    onSuccess: invalidateAll,
  });
}

type DecisionInput = { id: string; note: string };

export function useApprove() {
  const invalidateAll = useInvalidateAll();
  return useMutation({
    mutationFn: ({ id, note }: DecisionInput) => api.approve(id, note),
    onSettled: invalidateAll,
  });
}

export function useReject() {
  const invalidateAll = useInvalidateAll();
  return useMutation({
    mutationFn: ({ id, note }: DecisionInput) => api.reject(id, note),
    onSettled: invalidateAll,
  });
}

export function useUndoReject() {
  const invalidateAll = useInvalidateAll();
  return useMutation({
    mutationFn: (id: string) => api.undoReject(id),
    onSettled: invalidateAll,
  });
}
