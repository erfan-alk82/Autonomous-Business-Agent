import { screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { navigationMock, navigationState, renderWithProviders } from "@/test/test-utils";
import { BottomNav, SidebarNav } from "./app-nav";

vi.mock("next/navigation", () => navigationMock());

describe("app navigation", () => {
  it("marks the current section and keeps the overview inactive on sub-pages", () => {
    navigationState.pathname = "/app/workflows/wf-1042";
    renderWithProviders(<SidebarNav />);

    expect(screen.getByRole("link", { name: "Workflows" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: "Overview" })).not.toHaveAttribute("aria-current");
  });

  it("shows how many approvals are waiting, in words for screen readers", async () => {
    navigationState.pathname = "/app";
    renderWithProviders(<BottomNav />);

    const approvals = screen.getByRole("link", { name: /Approvals/ });
    expect(await within(approvals).findByText("waiting for your decision", { exact: false })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "New task" })).toHaveAttribute("href", "/app/tasks/new");
  });
});
