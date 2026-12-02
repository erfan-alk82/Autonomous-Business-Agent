import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import type { ApprovalRequest } from "@/lib/api/schemas";
import { ApprovalCard } from "./approval-card";

const IN_TEN_MINUTES = new Date(Date.now() + 10 * 60_000).toISOString();

const approval: ApprovalRequest = {
  id: "ap-1",
  workflowId: "wf-1",
  workflowTitle: "Sales review",
  stepId: "wf-1-s5",
  action: "Send re-engagement emails",
  reason: "Inactive customers responded to check-ins before.",
  riskLevel: "sensitive",
  rollbackPlan: "Emails cannot be recalled once sent.",
  affectedCount: 38,
  affectedLabel: "customers",
  preview: ["Harbor & Pine Outfitters", "Lumen Dental Group"],
  status: "pending",
  requestedAt: new Date().toISOString(),
  expiresAt: IN_TEN_MINUTES,
  decidedAt: null,
  decidedBy: null,
  decisionNote: null,
};

function renderCard() {
  const onApprove = vi.fn();
  const onReject = vi.fn();
  render(
    <ApprovalCard approval={approval} onApprove={onApprove} onReject={onReject} isApproving={false} isRejecting={false} />,
  );
  return { onApprove, onReject };
}

describe("ApprovalCard", () => {
  it("shows the action, who is affected and how to roll back before any decision", () => {
    renderCard();

    expect(screen.getByRole("heading", { name: "Send re-engagement emails" })).toBeInTheDocument();
    expect(screen.getAllByText("38 customers")[0]).toBeInTheDocument();
    expect(screen.getAllByText(/and 36 more/)[0]).toBeInTheDocument();
    expect(screen.getAllByText("Emails cannot be recalled once sent.")[0]).toBeInTheDocument();
  });

  it("rejects immediately, without a confirmation, passing the note", async () => {
    const user = userEvent.setup();
    const { onReject, onApprove } = renderCard();

    await user.type(screen.getByLabelText(/Note for the audit log/), "Wrong segment");
    await user.click(screen.getByRole("button", { name: "Reject" }));

    expect(onReject).toHaveBeenCalledWith("Wrong segment");
    expect(onApprove).not.toHaveBeenCalled();
  });

  it("asks for confirmation before approving and only approves on confirm", async () => {
    const user = userEvent.setup();
    const { onApprove } = renderCard();

    await user.click(screen.getByRole("button", { name: "Approve…" }));
    expect(onApprove).not.toHaveBeenCalled();

    await user.click(screen.getByRole("button", { name: "Approve and run" }));

    expect(onApprove).toHaveBeenCalledWith("");
  });

  it("does not approve when the confirmation is cancelled", async () => {
    const user = userEvent.setup();
    const { onApprove } = renderCard();

    await user.click(screen.getByRole("button", { name: "Approve…" }));
    await user.click(screen.getByRole("button", { name: "Cancel" }));

    expect(onApprove).not.toHaveBeenCalled();
  });

  it("blocks a decision with an over-long note and explains why", async () => {
    const user = userEvent.setup();
    const { onReject } = renderCard();
    const noteField = screen.getByLabelText(/Note for the audit log/);

    await user.click(noteField);
    await user.paste("x".repeat(501));
    await user.click(screen.getByRole("button", { name: "Reject" }));

    expect(onReject).not.toHaveBeenCalled();
    expect(screen.getByText("Keep the note under 500 characters")).toBeInTheDocument();
    expect(noteField).toHaveAttribute("aria-invalid", "true");
  });
});
