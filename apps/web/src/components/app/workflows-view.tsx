"use client";

import { Plus, Search, SearchX, Workflow as WorkflowIcon } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Button, buttonStyles } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/field";
import { StatePanel } from "@/components/ui/state-panel";
import { useWorkflows } from "@/lib/api/queries";
import { workflowStatusSchema, type WorkflowStatus } from "@/lib/api/schemas";
import { cn } from "@/lib/cn";
import { WORKFLOW_STATUS } from "@/lib/status";
import { ListSkeleton } from "./dashboard-view";
import { PageHeader } from "./page-header";
import { QueryError } from "./query-states";
import { WorkflowRow } from "./workflow-row";

const FILTERS: readonly (WorkflowStatus | "all")[] = [
  "all",
  "awaiting_approval",
  "running",
  "completed",
  "failed",
  "rejected",
];

/** Filters live in the URL so a filtered list can be shared and survives reloads. */
function useListFilters() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const parsedStatus = workflowStatusSchema.safeParse(searchParams.get("status"));
  const status: WorkflowStatus | "all" = parsedStatus.success ? parsedStatus.data : "all";
  const query = searchParams.get("q") ?? "";

  function update(next: { status?: WorkflowStatus | "all"; q?: string }) {
    const params = new URLSearchParams(searchParams.toString());
    const nextStatus = next.status ?? status;
    const nextQuery = next.q ?? query;
    if (nextStatus === "all") params.delete("status");
    else params.set("status", nextStatus);
    if (nextQuery) params.set("q", nextQuery);
    else params.delete("q");
    const search = params.toString();
    router.replace(search ? `${pathname}?${search}` : pathname, { scroll: false });
  }

  return { status, query, update };
}

export function WorkflowsView() {
  const { data, isPending, isError, error, refetch } = useWorkflows();
  const { status, query, update } = useListFilters();

  const normalizedQuery = query.trim().toLowerCase();
  const filtered =
    data?.filter(
      (workflow) =>
        (status === "all" || workflow.status === status) &&
        (!normalizedQuery || workflow.title.toLowerCase().includes(normalizedQuery)),
    ) ?? [];
  const countFor = (filter: WorkflowStatus | "all") =>
    data?.filter((workflow) => filter === "all" || workflow.status === filter).length ?? 0;

  return (
    <>
      <PageHeader
        title="Workflows"
        description="Every task you submitted, from plan to result."
        actions={
          <Link href="/app/tasks/new" className={buttonStyles()}>
            <Plus aria-hidden="true" className="size-4" />
            New task
          </Link>
        }
      />

      <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div role="group" aria-label="Filter by status" className="flex flex-wrap gap-1.5">
          {FILTERS.map((filter) => {
            const isActive = filter === status;
            return (
              <button
                key={filter}
                type="button"
                aria-pressed={isActive}
                onClick={() => update({ status: filter })}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                  isActive ? "border-ink bg-ink text-paper" : "border-line bg-surface text-muted hover:text-ink",
                )}
              >
                {filter === "all" ? "All" : WORKFLOW_STATUS[filter].label}
                {data && <span className="tabular-nums opacity-70">{countFor(filter)}</span>}
              </button>
            );
          })}
        </div>
        <div className="relative md:w-72">
          <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted" />
          <Input
            type="search"
            aria-label="Search workflows by title"
            placeholder="Search by title"
            defaultValue={query}
            onChange={(event) => update({ q: event.target.value })}
            className="pl-10"
          />
        </div>
      </div>

      <Card>
        {isPending && <ListSkeleton rows={5} />}
        {isError && <QueryError error={error} onRetry={() => refetch()} what="workflows" />}
        {data?.length === 0 && (
          <StatePanel
            icon={WorkflowIcon}
            title="No workflows yet"
            description="Describe a business task and an agent will plan it for you."
            action={
              <Link href="/app/tasks/new" className={buttonStyles()}>
                Create your first task
              </Link>
            }
          />
        )}
        {data && data.length > 0 && filtered.length === 0 && (
          <StatePanel
            icon={SearchX}
            title="No matching workflows"
            description="Try another status or search term."
            action={
              <Button variant="outline" onClick={() => update({ status: "all", q: "" })}>
                Clear filters
              </Button>
            }
          />
        )}
        {filtered.length > 0 && (
          <>
            <p className="sr-only" role="status">
              {filtered.length} workflows shown
            </p>
            <ul className="divide-y divide-line">
              {filtered.map((workflow) => (
                <WorkflowRow key={workflow.id} workflow={workflow} />
              ))}
            </ul>
          </>
        )}
      </Card>
    </>
  );
}
