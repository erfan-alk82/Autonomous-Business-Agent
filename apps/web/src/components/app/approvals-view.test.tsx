import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useToastStore } from "@/lib/stores/toast-store";
import { navigationMock, renderWithProviders } from "@/test/test-utils";
import { ApprovalsView } from "./approvals-view";

vi.mock("next/navigation", () => navigationMock());

function latestToast() {
  return useToastStore.getState().toasts.at(-1);
}

beforeEach(() => {
  useToastStore.setState({ toasts: [] });
});

describe("ApprovalsView", () => {
  it("rejects a request, confirms it in a toast, and restores it on undo", async () => {
    const user = userEvent.setup();
    renderWithProviders(<ApprovalsView />);
    const card = await screen.findByRole("article", { name: "Update CRM status to churned" });

    await user.click(within(card).getByRole("button", { name: "Reject" }));

    await waitFor(() => expect(latestToast()?.message).toMatch(/^Rejected: Update CRM status to churned/));
    await waitFor(() =>
      expect(screen.queryByRole("article", { name: "Update CRM status to churned" })).not.toBeInTheDocument(),
    );
    expect(screen.getByRole("heading", { name: /Waiting for you/ })).toHaveFocus();

    latestToast()?.action?.onAction();

    expect(await screen.findByRole("article", { name: "Update CRM status to churned" })).toBeInTheDocument();
  });

  it("approves only after confirming and moves the request to the history", async () => {
    const user = userEvent.setup();
    renderWithProviders(<ApprovalsView />);
    const card = await screen.findByRole("article", { name: "Send re-engagement emails" });

    await user.click(within(card).getByRole("button", { name: "Approve…" }));
    await user.click(within(card).getByRole("button", { name: "Approve and run" }));

    await waitFor(() => expect(latestToast()?.message).toMatch(/^Approved: Send re-engagement emails \(38 customers\)/));
    const history = screen.getByRole("region", { name: "Decision history" });
    expect(await within(history).findByText("Send re-engagement emails")).toBeInTheDocument();
    expect(within(history).getAllByText("Approved")[0]).toBeInTheDocument();
  });
});
