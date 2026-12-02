"use client";

import { ChevronRight } from "lucide-react";
import Link from "next/link";
import type { Workflow } from "@/lib/api/schemas";
import { formatDateTime, formatRelative } from "@/lib/format";
import { useNow } from "@/lib/use-now";
import { WorkflowStatusBadge } from "./status-badges";

function progressLabel(workflow: Workflow): string {
  if (workflow.status === "planning") return "Agent is drafting a plan";
  const done = workflow.steps.filter((step) => step.status === "completed").length;
  return `${done} of ${workflow.steps.length} steps done`;
}

/** One workflow in a list; the whole row is a single link target. */
export function WorkflowRow({ workflow }: { workflow: Workflow }) {
  const now = useNow();

  return (
    <li>
      <Link
        href={`/app/workflows/${workflow.id}`}
        className="group grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1.5 px-5 py-4 transition-colors hover:bg-sunken/60 sm:grid-cols-[1fr_9rem_8rem_auto]"
      >
        <div className="min-w-0">
          <p className="truncate font-medium group-hover:text-accent">{workflow.title}</p>
          <p className="mt-0.5 text-xs text-muted">{progressLabel(workflow)}</p>
        </div>
        <div className="col-start-1 row-start-2 sm:col-start-auto sm:row-start-auto">
          <WorkflowStatusBadge status={workflow.status} />
        </div>
        <time
          dateTime={workflow.createdAt}
          title={formatDateTime(workflow.createdAt)}
          className="hidden text-sm text-muted sm:block"
        >
          {formatRelative(workflow.createdAt, now)}
        </time>
        <ChevronRight
          aria-hidden="true"
          className="row-span-2 size-4 text-muted transition-transform group-hover:translate-x-0.5 sm:row-span-1"
        />
      </Link>
    </li>
  );
}
