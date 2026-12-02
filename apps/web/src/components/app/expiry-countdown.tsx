"use client";

import { Clock } from "lucide-react";
import { formatCountdown } from "@/lib/format";
import { cn } from "@/lib/cn";
import { useNow } from "@/lib/use-now";

const WARNING_THRESHOLD_MS = 5 * 60_000;

type ExpiryCountdownProps = {
  expiresAt: string;
  className?: string;
};

/**
 * Time left before an approval auto-rejects. Escalates to the danger color
 * and says so in words in the last five minutes (never color alone).
 * Not a live region: a ticking announcement every second would be noise.
 */
export function ExpiryCountdown({ expiresAt, className }: ExpiryCountdownProps) {
  const now = useNow();
  const remaining = Date.parse(expiresAt) - now;
  const isUrgent = remaining <= WARNING_THRESHOLD_MS;

  if (remaining <= 0) {
    return <span className={cn("text-xs font-medium text-danger", className)}>Expired, refreshing…</span>;
  }

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 text-xs tabular-nums",
        isUrgent ? "font-medium text-danger" : "text-muted",
        className,
      )}
    >
      <Clock aria-hidden="true" className="size-3.5" />
      {isUrgent ? "Expires soon: " : "Auto-rejects in "}
      {formatCountdown(remaining)}
    </span>
  );
}
