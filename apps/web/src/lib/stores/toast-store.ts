import { create } from "zustand";

export type ToastTone = "success" | "error" | "info";

export type ToastAction = {
  label: string;
  onAction: () => void;
};

export type Toast = {
  id: string;
  tone: ToastTone;
  message: string;
  action?: ToastAction;
  /** Milliseconds before auto-dismiss; paused while hovered or focused. */
  durationMs: number;
};

type ToastInput = Omit<Toast, "id" | "durationMs"> & { durationMs?: number };

type ToastState = {
  toasts: readonly Toast[];
  show: (toast: ToastInput) => string;
  dismiss: (id: string) => void;
};

const DEFAULT_DURATION_MS = 5_000;
// Undo needs time to notice and reach the button (at least 10 s).
const ACTION_DURATION_MS = 10_000;
const MAX_VISIBLE_TOASTS = 3;

let nextId = 0;

export const useToastStore = create<ToastState>((set) => ({
  toasts: [],
  show: (input) => {
    nextId += 1;
    const id = `toast-${nextId}`;
    const toast: Toast = {
      ...input,
      id,
      durationMs: input.durationMs ?? (input.action ? ACTION_DURATION_MS : DEFAULT_DURATION_MS),
    };
    set((state) => ({ toasts: [...state.toasts, toast].slice(-MAX_VISIBLE_TOASTS) }));
    return id;
  },
  dismiss: (id) => set((state) => ({ toasts: state.toasts.filter((toast) => toast.id !== id) })),
}));

/** Convenience accessor for components that only need to raise toasts. */
export function useToast(): ToastState["show"] {
  return useToastStore((state) => state.show);
}
