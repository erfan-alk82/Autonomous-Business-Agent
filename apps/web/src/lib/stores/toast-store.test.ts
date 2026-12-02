import { beforeEach, describe, expect, it } from "vitest";
import { useToastStore } from "./toast-store";

beforeEach(() => {
  useToastStore.setState({ toasts: [] });
});

describe("toast store", () => {
  it("gives plain messages a short duration and actionable ones at least 10 seconds", () => {
    const { show } = useToastStore.getState();

    show({ tone: "info", message: "Saved" });
    show({ tone: "info", message: "Rejected", action: { label: "Undo", onAction: () => {} } });

    const [plain, withAction] = useToastStore.getState().toasts;
    expect(plain?.durationMs).toBe(5_000);
    expect(withAction?.durationMs).toBeGreaterThanOrEqual(10_000);
  });

  it("keeps only the three most recent toasts", () => {
    const { show } = useToastStore.getState();

    ["one", "two", "three", "four"].forEach((message) => show({ tone: "info", message }));

    expect(useToastStore.getState().toasts.map((toast) => toast.message)).toEqual(["two", "three", "four"]);
  });

  it("dismisses a toast by id", () => {
    const id = useToastStore.getState().show({ tone: "success", message: "Done" });

    useToastStore.getState().dismiss(id);

    expect(useToastStore.getState().toasts).toHaveLength(0);
  });
});
