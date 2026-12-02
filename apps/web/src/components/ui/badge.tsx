import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type BadgeTone = "neutral" | "ok" | "info" | "danger" | "accent" | "pending";

const TONE_CLASSES: Record<BadgeTone, string> = {
  neutral: "bg-sunken text-muted",
  ok: "bg-ok/10 text-ok",
  info: "bg-info/10 text-info",
  danger: "bg-danger/10 text-danger",
  accent: "bg-accent/10 text-accent",
  pending: "bg-pending/10 text-pending",
};

const DOT_CLASSES: Record<BadgeTone, string> = {
  neutral: "bg-muted",
  ok: "bg-ok",
  info: "bg-info",
  danger: "bg-danger",
  accent: "bg-accent",
  pending: "bg-pending",
};

type BadgeProps = {
  tone?: BadgeTone;
  /** Shows a leading dot; `pulse` animates it for in-progress states. */
  dot?: "static" | "pulse";
  className?: string;
  children: ReactNode;
};

/** Small status label. Always carries text, so meaning never relies on color alone. */
export function Badge({ tone = "neutral", dot, className, children }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap",
        TONE_CLASSES[tone],
        className,
      )}
    >
      {dot && (
        <span
          aria-hidden="true"
          className={cn("size-1.5 rounded-full", DOT_CLASSES[tone], dot === "pulse" && "animate-pulse-dot")}
        />
      )}
      {children}
    </span>
  );
}
