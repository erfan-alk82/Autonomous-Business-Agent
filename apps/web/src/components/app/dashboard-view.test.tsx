import { screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { navigationMock, renderWithProviders } from "@/test/test-utils";
import { DashboardView } from "./dashboard-view";

vi.mock("next/navigation", () => navigationMock());

describe("DashboardView", () => {
  it("shows the summary counts once data has loaded", async () => {
    renderWithProviders(<DashboardView />);

    const summary = await screen.findByRole("region", { name: "Summary" });
    const waiting = within(summary).getByRole("link", { name: /Waiting for you/ });
    expect(await within(waiting).findByText("2")).toBeInTheDocument();
  });

  it("lists approvals that need a decision with a link to review each", async () => {
    renderWithProviders(<DashboardView />);

    expect(await screen.findByRole("link", { name: "Review: Send re-engagement emails" })).toHaveAttribute(
      "href",
      "/app/approvals#ap-207",
    );
    expect(screen.getByRole("link", { name: "Review: Update CRM status to churned" })).toBeInTheDocument();
  });

  it("shows recent workflows with their status", async () => {
    renderWithProviders(<DashboardView />);

    const row = await screen.findByRole("link", { name: /Weekly pipeline summary/ });
    expect(row).toHaveAttribute("href", "/app/workflows/wf-1040");
    expect(within(row).getByText("Running")).toBeInTheDocument();
  });
});
