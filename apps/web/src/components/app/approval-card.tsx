"use client";

import { Check, X } from "lucide-react";
import Link from "next/link";
import { useId, useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/field";
import type { ApprovalRequest } from "@/lib/api/schemas";
import { decisionNoteSchema } from "@/lib/api/schemas";
import { formatCount, formatDateTime, formatRelative } from "@/lib/format";
import { useNow } from "@/lib/use-now";
import { ExpiryCountdown } from "./expiry-countdown";
import { ApprovalStatusBadge, RiskBadge } from "./status-badges";

const PREVIEW_LIMIT = 3;

type ApprovalCardProps = {
  approval: ApprovalRequest;
  onApprove: (note: string) => void;
  onReject: (note: string) => void;
  isApproving: boolean;
  isRejecting: boolean;
};

function previewText(approval: ApprovalRequest): string {
  const shown = approval.preview.slice(0, PREVIEW_LIMIT);
  const rest = approval.affectedCount - shown.length;
  return rest > 0 ? `${shown.join(", ")} and ${rest} more` : shown.join(", ");
}

/** A pending approval with everything needed to decide, in one place. */
export function ApprovalCard({ approval, onApprove, onReject, isApproving, isRejecting }: ApprovalCardProps) {
  const [note, setNote] = useState("");
  const [noteError, setNoteError] = useState<string | null>(null);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const headingId = useId();
  const noteId = useId();
  const noteErrorId = useId();
  const affected = formatCount(approval.affectedCount, approval.affectedLabel);

  function validatedNote(): string | null {
    const parsed = decisionNoteSchema.safeParse(note);
    if (!parsed.success) {
      setNoteError(parsed.error.issues[0]?.message ?? "Check the note");
      return null;
    }
    setNoteError(null);
    return parsed.data;
  }

  function handleApproveClick() {
    if (validatedNote() !== null) setIsConfirmOpen(true);
  }

  function handleConfirm() {
    const value = validatedNote();
    if (value === null) return;
    setIsConfirmOpen(false);
    onApprove(value);
  }

  function handleReject() {
    const value = validatedNote();
    if (value !== null) onReject(value);
  }

  return (
    <article
      id={approval.id}
      aria-labelledby={headingId}
      className="scroll-mt-24 overflow-hidden rounded-2xl border border-accent/35 bg-surface shadow-card target:ring-2 target:ring-accent"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-accent/6 px-5 py-3">
        <div className="flex items-center gap-2">
          <ApprovalStatusBadge status={approval.status} />
          <RiskBadge level={approval.riskLevel} />
        </div>
        <ExpiryCountdown expiresAt={approval.expiresAt} />
      </div>

      <div className="grid gap-6 p-5 md:grid-cols-[1.4fr_1fr]">
        <div>
          <Link href={`/app/workflows/${approval.workflowId}`} className="text-xs text-muted hover:text-accent">
            {approval.workflowTitle}
          </Link>
          <h3 id={headingId} className="mt-1 font-display text-3xl leading-tight">
            {approval.action}
          </h3>
          <p className="mt-3 text-sm leading-6">
            <span className="font-medium">Why the agent proposes this: </span>
            {approval.reason}
          </p>
        </div>

        <dl className="space-y-3 rounded-xl bg-sunken p-4 text-sm">
          <div>
            <dt className="text-xs text-muted">Affects</dt>
            <dd className="mt-0.5 font-medium">{affected}</dd>
            <dd className="mt-0.5 text-xs text-muted">{previewText(approval)}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted">If something goes wrong</dt>
            <dd className="mt-0.5 leading-5">{approval.rollbackPlan}</dd>
          </div>
        </dl>
      </div>

      <div className="border-t border-line px-5 py-4">
        <label htmlFor={noteId} className="text-sm font-medium">
          Note for the audit log <span className="font-normal text-muted">(optional)</span>
        </label>
        <Textarea
          id={noteId}
          value={note}
          onChange={(event) => setNote(event.target.value)}
          rows={2}
          aria-invalid={noteError ? true : undefined}
          aria-describedby={noteError ? noteErrorId : undefined}
          placeholder="e.g. Checked the draft wording with the sales lead"
          className="mt-1.5 min-h-0"
        />
        {noteError && (
          <p id={noteErrorId} className="mt-1.5 text-sm font-medium text-danger">
            {noteError}
          </p>
        )}
        <div className="mt-4 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button variant="outline" onClick={handleReject} isLoading={isRejecting} disabled={isApproving}>
            <X aria-hidden="true" className="size-4" />
            Reject
          </Button>
          <Button variant="accent" onClick={handleApproveClick} isLoading={isApproving} disabled={isRejecting}>
            <Check aria-hidden="true" className="size-4" />
            Approve…
          </Button>
        </div>
      </div>

      <Dialog
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        title={`${approval.action}?`}
        description={
          <>
            This affects <strong className="font-semibold text-ink">{affected}</strong>: {previewText(approval)}.
          </>
        }
        footer={
          <>
            <Button variant="outline" onClick={() => setIsConfirmOpen(false)} data-autofocus>
              Cancel
            </Button>
            <Button variant="accent" onClick={handleConfirm}>
              Approve and run
            </Button>
          </>
        }
      >
        <p className="rounded-xl border border-danger/25 bg-danger/6 p-3 text-sm leading-6">
          <span className="font-medium">Can it be undone? </span>
          {approval.rollbackPlan}
        </p>
      </Dialog>
    </article>
  );
}

/** Compact history entry for an approval that was already decided or expired. */
export function DecidedApproval({ approval }: { approval: ApprovalRequest }) {
  const now = useNow();
  const decidedAt = approval.decidedAt ?? approval.expiresAt;

  return (
    <li className="flex flex-wrap items-center gap-x-4 gap-y-2 px-5 py-4">
      <div className="min-w-0 flex-1">
        <p className="font-medium">{approval.action}</p>
        <p className="mt-0.5 text-xs text-muted">
          {approval.workflowTitle} ·{" "}
          <time dateTime={decidedAt} title={formatDateTime(decidedAt)}>
            {formatRelative(decidedAt, now)}
          </time>
          {approval.decidedBy && ` · ${approval.decidedBy}`}
        </p>
        {approval.decisionNote && <p className="mt-1.5 text-sm text-muted">“{approval.decisionNote}”</p>}
      </div>
      <ApprovalStatusBadge status={approval.status} />
    </li>
  );
}
