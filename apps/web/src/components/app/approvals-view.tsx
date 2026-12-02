"use client";

import { History, PartyPopper } from "lucide-react";
import { useRouter } from "next/navigation";
import { useRef } from "react";
import { Card, CardHeader } from "@/components/ui/card";
import { StatePanel } from "@/components/ui/state-panel";
import { useApprovals, useApprove, useReject, useUndoReject } from "@/lib/api/queries";
import type { ApprovalRequest } from "@/lib/api/schemas";
import { formatCount } from "@/lib/format";
import { useToast } from "@/lib/stores/toast-store";
import { ApprovalCard, DecidedApproval } from "./approval-card";
import { ListSkeleton } from "./dashboard-view";
import { PageHeader } from "./page-header";
import { QueryError } from "./query-states";

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : "Something went wrong. Please try again.";
}

export function ApprovalsView() {
  const { data, isPending, isError, error, refetch } = useApprovals();
  const approve = useApprove();
  const reject = useReject();
  const undoReject = useUndoReject();
  const showToast = useToast();
  const router = useRouter();
  const pendingHeadingRef = useRef<HTMLHeadingElement>(null);

  const pending = data?.filter((approval) => approval.status === "pending") ?? [];
  const decided = data?.filter((approval) => approval.status !== "pending") ?? [];

  // The decided card leaves the list; keep keyboard focus somewhere sensible.
  function restoreFocus() {
    requestAnimationFrame(() => pendingHeadingRef.current?.focus());
  }

  function handleUndo(approval: ApprovalRequest) {
    undoReject.mutate(approval.id, {
      onSuccess: () => showToast({ tone: "info", message: `Rejection undone. "${approval.action}" is waiting for you again.` }),
      onError: (undoError) => showToast({ tone: "error", message: errorMessage(undoError) }),
    });
  }

  function handleApprove(approval: ApprovalRequest, note: string) {
    approve.mutate(
      { id: approval.id, note },
      {
        onSuccess: () => {
          showToast({
            tone: "success",
            message: `Approved: ${approval.action} (${formatCount(approval.affectedCount, approval.affectedLabel)}). The agent is running it now.`,
            action: { label: "View workflow", onAction: () => router.push(`/app/workflows/${approval.workflowId}`) },
          });
          restoreFocus();
        },
        onError: (approveError) => showToast({ tone: "error", message: errorMessage(approveError) }),
      },
    );
  }

  function handleReject(approval: ApprovalRequest, note: string) {
    reject.mutate(
      { id: approval.id, note },
      {
        onSuccess: () => {
          showToast({
            tone: "info",
            message: `Rejected: ${approval.action}. Nothing was sent or changed.`,
            action: { label: "Undo", onAction: () => handleUndo(approval) },
          });
          restoreFocus();
        },
        onError: (rejectError) => showToast({ tone: "error", message: errorMessage(rejectError) }),
      },
    );
  }

  return (
    <>
      <PageHeader
        title="Approvals"
        description="Agents pause before anything that changes data or contacts people. Nothing runs until you decide."
      />

      {isPending && (
        <Card>
          <ListSkeleton rows={3} />
        </Card>
      )}
      {isError && (
        <Card>
          <QueryError error={error} onRetry={() => refetch()} what="approvals" />
        </Card>
      )}

      {data && (
        <div className="space-y-10">
          <section aria-labelledby="pending-heading">
            <h2
              id="pending-heading"
              ref={pendingHeadingRef}
              tabIndex={-1}
              className="mb-4 flex items-center gap-2 text-sm font-semibold focus:outline-none"
            >
              Waiting for you
              <span className="rounded-full bg-sunken px-2 py-0.5 text-xs font-medium text-muted tabular-nums">
                {pending.length}
              </span>
            </h2>
            {pending.length === 0 ? (
              <Card>
                <StatePanel
                  icon={PartyPopper}
                  title="You're all caught up"
                  description="No actions are waiting for approval. Agents keep working on safe steps in the meantime."
                />
              </Card>
            ) : (
              <div className="space-y-5">
                {pending.map((approval) => (
                  <ApprovalCard
                    key={approval.id}
                    approval={approval}
                    onApprove={(note) => handleApprove(approval, note)}
                    onReject={(note) => handleReject(approval, note)}
                    isApproving={approve.isPending && approve.variables?.id === approval.id}
                    isRejecting={reject.isPending && reject.variables?.id === approval.id}
                  />
                ))}
              </div>
            )}
          </section>

          <Card role="region" aria-label="Decision history">
            <CardHeader title="Decision history" description="Every decision is kept in the audit log." />
            {decided.length === 0 ? (
              <StatePanel icon={History} title="No decisions yet" description="Approved, rejected and expired requests appear here." />
            ) : (
              <ul className="divide-y divide-line">
                {decided.map((approval) => (
                  <DecidedApproval key={approval.id} approval={approval} />
                ))}
              </ul>
            )}
          </Card>
        </div>
      )}
    </>
  );
}
