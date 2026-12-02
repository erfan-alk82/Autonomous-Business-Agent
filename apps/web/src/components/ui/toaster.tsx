"use client";

import { CircleAlert, CircleCheck, Info, X, type LucideIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { useToastStore, type Toast, type ToastTone } from "@/lib/stores/toast-store";

const TONE_ICON: Record<ToastTone, LucideIcon> = {
  success: CircleCheck,
  error: CircleAlert,
  info: Info,
};

const TONE_CLASSES: Record<ToastTone, string> = {
  success: "text-ok",
  error: "text-danger",
  info: "text-info",
};

/**
 * Renders toasts in a polite live region. Toasts never take focus; the timer
 * pauses while the pointer or keyboard focus is inside one (WCAG 2.2.1).
 */
export function Toaster() {
  const toasts = useToastStore((state) => state.toasts);

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-4 bottom-4 z-50 flex flex-col items-end gap-2 sm:inset-x-auto sm:right-6 sm:bottom-6"
    >
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} />
      ))}
    </div>
  );
}

function ToastItem({ toast }: { toast: Toast }) {
  const dismiss = useToastStore((state) => state.dismiss);
  const [isPaused, setIsPaused] = useState(false);
  const remainingMs = useRef(toast.durationMs);
  const Icon = TONE_ICON[toast.tone];

  useEffect(() => {
    if (isPaused) return;
    const startedAt = Date.now();
    const timer = setTimeout(() => dismiss(toast.id), remainingMs.current);
    return () => {
      clearTimeout(timer);
      remainingMs.current -= Date.now() - startedAt;
    };
  }, [isPaused, dismiss, toast.id]);

  function handleAction() {
    toast.action?.onAction();
    dismiss(toast.id);
  }

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      className="pointer-events-auto flex w-full max-w-sm animate-rise items-start gap-3 rounded-2xl border border-line bg-surface p-4 text-sm shadow-card"
    >
      <Icon aria-hidden="true" className={cn("mt-0.5 size-4 shrink-0", TONE_CLASSES[toast.tone])} />
      <p className="min-w-0 flex-1 leading-5">{toast.message}</p>
      {toast.action && (
        <button
          type="button"
          onClick={handleAction}
          className="shrink-0 rounded-full px-2 font-medium text-accent underline-offset-4 hover:underline"
        >
          {toast.action.label}
        </button>
      )}
      <button
        type="button"
        onClick={() => dismiss(toast.id)}
        aria-label="Dismiss notification"
        className="-m-1 inline-flex size-6 shrink-0 items-center justify-center rounded-full text-muted hover:bg-sunken hover:text-ink"
      >
        <X aria-hidden="true" className="size-3.5" />
      </button>
    </div>
  );
}
