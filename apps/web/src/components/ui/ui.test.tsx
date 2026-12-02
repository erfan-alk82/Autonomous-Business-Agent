import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { QueryError } from "@/components/app/query-states";
import { ThemeToggle } from "@/components/theme-toggle";
import { ApiError } from "@/lib/api/client";
import { useToastStore } from "@/lib/stores/toast-store";
import { Toaster } from "./toaster";

beforeEach(() => {
  useToastStore.setState({ toasts: [] });
});

describe("Toaster", () => {
  it("announces toasts in a polite live region and runs the action once", async () => {
    const user = userEvent.setup();
    const onAction = vi.fn();
    render(<Toaster />);

    act(() => {
      useToastStore.getState().show({ tone: "info", message: "Rejected: Send emails", action: { label: "Undo", onAction } });
    });

    const region = screen.getByRole("status");
    expect(region).toHaveAttribute("aria-live", "polite");
    expect(region).toHaveTextContent("Rejected: Send emails");

    await user.click(screen.getByRole("button", { name: "Undo" }));

    expect(onAction).toHaveBeenCalledOnce();
    expect(screen.queryByText("Rejected: Send emails")).not.toBeInTheDocument();
  });

  it("dismisses on request", async () => {
    const user = userEvent.setup();
    render(<Toaster />);
    act(() => {
      useToastStore.getState().show({ tone: "success", message: "Saved" });
    });

    await user.click(screen.getByRole("button", { name: "Dismiss notification" }));

    expect(screen.queryByText("Saved")).not.toBeInTheDocument();
  });

  it("dismisses automatically after its duration", () => {
    vi.useFakeTimers();
    render(<Toaster />);
    act(() => {
      useToastStore.getState().show({ tone: "success", message: "Saved", durationMs: 1_000 });
    });

    act(() => {
      vi.advanceTimersByTime(1_100);
    });

    expect(screen.queryByText("Saved")).not.toBeInTheDocument();
    vi.useRealTimers();
  });
});

describe("QueryError", () => {
  it("offers a retry for a failed request", async () => {
    const user = userEvent.setup();
    const onRetry = vi.fn();
    render(<QueryError error={new Error("Network down")} onRetry={onRetry} what="approvals" />);

    expect(screen.getByRole("alert")).toHaveTextContent("Couldn't load approvals");
    await user.click(screen.getByRole("button", { name: "Try again" }));

    expect(onRetry).toHaveBeenCalledOnce();
  });

  it("explains a missing item and links back instead of retrying", () => {
    render(<QueryError error={new ApiError(404, "Report rep-1 was not found")} onRetry={vi.fn()} backHref="/app/reports" />);

    expect(screen.getByRole("heading", { name: "Not found" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Try again" })).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Go back" })).toHaveAttribute("href", "/app/reports");
  });
});

describe("ThemeToggle", () => {
  it("is a named button", () => {
    render(<ThemeToggle />);

    expect(screen.getByRole("button", { name: "Toggle color theme" })).toBeInTheDocument();
  });
});
