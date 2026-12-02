import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

type StatePanelProps = {
  icon: LucideIcon;
  title: string;
  description: ReactNode;
  action?: ReactNode;
  tone?: "neutral" | "danger";
  className?: string;
};

/**
 * Shared shell for a container's empty and error states: says what happened
 * and always offers a next step.
 */
export function StatePanel({ icon: Icon, title, description, action, tone = "neutral", className }: StatePanelProps) {
  return (
    <div
      role={tone === "danger" ? "alert" : undefined}
      className={cn("flex flex-col items-center gap-3 px-6 py-14 text-center", className)}
    >
      <span
        className={cn(
          "flex size-11 items-center justify-center rounded-full",
          tone === "danger" ? "bg-danger/10 text-danger" : "bg-sunken text-muted",
        )}
      >
        <Icon aria-hidden="true" className="size-5" />
      </span>
      <h3 className="font-display text-2xl">{title}</h3>
      <p className="max-w-sm text-sm text-muted">{description}</p>
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}
