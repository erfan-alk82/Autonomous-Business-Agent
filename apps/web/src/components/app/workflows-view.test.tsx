import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { navigationMock, navigationState, renderWithProviders, routerMock } from "@/test/test-utils";
import { WorkflowsView } from "./workflows-view";

vi.mock("next/navigation", () => navigationMock());

beforeEach(() => {
  navigationState.pathname = "/app/workflows";
  navigationState.searchParams = new URLSearchParams();
  routerMock.replace.mockClear();
});

describe("WorkflowsView", () => {
  it("lists all workflows by default", async () => {
    renderWithProviders(<WorkflowsView />);

    expect(await screen.findByRole("link", { name: /Q3 regional revenue analysis/ })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Invoice reconciliation/ })).toBeInTheDocument();
  });

  it("shows only workflows with the status from the URL", async () => {
    navigationState.searchParams = new URLSearchParams("status=failed");
    renderWithProviders(<WorkflowsView />);

    expect(await screen.findByRole("link", { name: /Invoice reconciliation/ })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /Q3 regional revenue analysis/ })).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Failed/ })).toHaveAttribute("aria-pressed", "true");
  });

  it("writes the chosen filter to the URL so it can be shared", async () => {
    const user = userEvent.setup();
    renderWithProviders(<WorkflowsView />);
    await screen.findByRole("link", { name: /Q3 regional revenue analysis/ });

    await user.click(screen.getByRole("button", { name: /Completed/ }));

    expect(routerMock.replace).toHaveBeenCalledWith("/app/workflows?status=completed", { scroll: false });
  });

  it("explains an empty result and offers to clear the filters", async () => {
    const user = userEvent.setup();
    navigationState.searchParams = new URLSearchParams("q=does-not-exist");
    renderWithProviders(<WorkflowsView />);

    expect(await screen.findByRole("heading", { name: "No matching workflows" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Clear filters" }));

    expect(routerMock.replace).toHaveBeenCalledWith("/app/workflows", { scroll: false });
  });
});
