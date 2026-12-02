import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { navigationMock, renderWithProviders, routerMock } from "@/test/test-utils";
import { NewTaskView } from "./new-task-view";

vi.mock("next/navigation", () => navigationMock());

beforeEach(() => {
  routerMock.push.mockClear();
});

describe("NewTaskView", () => {
  it("explains a too-short request and focuses the field instead of submitting", async () => {
    const user = userEvent.setup();
    renderWithProviders(<NewTaskView />);

    await user.click(screen.getByRole("button", { name: "Submit task" }));

    const field = screen.getByRole("textbox", { name: "What should the agent do?" });
    expect(await screen.findByText(/at least 20 characters/)).toBeInTheDocument();
    expect(field).toHaveFocus();
    expect(field).toHaveAttribute("aria-invalid", "true");
    expect(routerMock.push).not.toHaveBeenCalled();
  });

  it("fills the request from an example and opens the new workflow after submitting", async () => {
    const user = userEvent.setup();
    renderWithProviders(<NewTaskView />);

    await user.click(screen.getByRole("button", { name: /Summarize support tickets by topic/ }));
    await user.click(screen.getByRole("radio", { name: "Last 90 days" }));
    await user.click(screen.getByRole("button", { name: "Submit task" }));

    await waitFor(() => expect(routerMock.push).toHaveBeenCalledWith(expect.stringMatching(/^\/app\/workflows\/wf-\d+$/)));
  });
});
