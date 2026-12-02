import { screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { navigationMock, renderWithProviders } from "@/test/test-utils";
import { WorkflowDetailView } from "./workflow-detail-view";

vi.mock("next/navigation", () => navigationMock());

describe("WorkflowDetailView", () => {
  it("explains that the workflow is paused and links to the approval", async () => {
    renderWithProviders(<WorkflowDetailView id="wf-1042" />);

    expect(await screen.findByText("Paused for your approval")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Review request" })).toHaveAttribute("href", "/app/approvals");
    expect(screen.getByText("Send re-engagement emails")).toBeInTheDocument();
    expect(await screen.findByText("Paused for approval: Send re-engagement emails")).toBeInTheDocument();
  });

  it("shows which step failed and what was kept", async () => {
    renderWithProviders(<WorkflowDetailView id="wf-1038" />);

    const alert = await screen.findByRole("alert");
    expect(alert).toHaveTextContent("Stopped at “Load payments from bank feed”");
    expect(alert).toHaveTextContent("Completed steps and their data are kept");
  });

  it("links a completed workflow to its report", async () => {
    renderWithProviders(<WorkflowDetailView id="wf-1039" />);

    expect(await screen.findByRole("link", { name: "Read the report" })).toHaveAttribute("href", "/app/reports/rep-311");
  });

  it("shows a not-found state with a way back for an unknown id", async () => {
    renderWithProviders(<WorkflowDetailView id="wf-unknown" />);

    expect(await screen.findByRole("heading", { name: "Not found" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "All workflows" })).toHaveAttribute("href", "/app/workflows");
  });
});
