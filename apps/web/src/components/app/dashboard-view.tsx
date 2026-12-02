"use client";

import { ArrowRight, CheckCircle2, ClipboardCheck, Inbox, Plus, Workflow as WorkflowIcon, XCircle } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { buttonStyles } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { StatePanel } from "@/components/ui/state-panel";
import { useApprovals, useDashboardSummary, useWorkflows } from "@/lib/api/queries";
import type { DashboardSummary } from "@/lib/api/schemas";
import { formatCount } from "@/lib/format";
import { ExpiryCountdown } from "./expiry-countdown";
import { PageHeader } from "./page-header";
import { QueryError } from "./query-states";
import { RiskBadge } from "./status-badges";
import { WorkflowRow } from "./workflow-row";

const RECENT_WORKFLOW_LIMIT = 5;

type Tile = {
  key: keyof DashboardSummary;
  label: string;
  context: string;
  icon: LucideIcon;
  href: string;
};

const TILES: readonly Tile[] = [
  { key: "pendingApprovals", label: "Waiting for you", context: "approvals", icon: ClipboardCheck, href: "/app/approvals" },
  { key: "activeWorkflows", label: "In progress", context: "workflows", icon: WorkflowIcon, href: "/app/workflows" },
  { key: "completedThisWeek", label: "Completed", context: "this week", icon: CheckCircle2, href: "/app/workflows" },
  { key: "failedThisWeek", label: "Failed", context: "this week", icon: XCircle, href: "/app/workflows" },
];

export function DashboardView() {
  return (
    <>
      <PageHeader
        title="Overview"
        description="What your agents are doing, and what needs you."
        actions={
          <Link href="/app/tasks/new" className={buttonStyles()}>
            <Plus aria-hidden="true" className="size-4" />
            New task
          </Link>
        }
      />
      <div className="space-y-8">
        <StatTiles />
        <div className="grid gap-8 xl:grid-cols-[1.1fr_1fr]">
          <PendingApprovals />
          <RecentWorkflows />
        </div>
      </div>
    </>
  );
}

function StatTiles() {
  const { data, isPending, isError, error, refetch } = useDashboardSummary();

  if (isError) return <Card><QueryError error={error} onRetry={() => refetch()} what="the overview" /></Card>;

  return (
    <section aria-label="Summary">
      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {TILES.map(({ key, label, context, icon: Icon, href }) => {
          const isGate = key === "pendingApprovals" && (data?.[key] ?? 0) > 0;
          return (
            <li key={key}>
              <Link
                href={href}
                className={
                  isGate
                    ? "group block h-full rounded-2xl border border-accent/40 bg-surface p-5 shadow-card transition-colors hover:border-accent"
                    : "group block h-full rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-ink/25"
                }
              >
                <div className="flex items-center justify-between text-sm text-muted">
                  {label}
                  <Icon aria-hidden="true" className={isGate ? "size-4 text-accent" : "size-4"} />
                </div>
                {isPending ? (
                  <Skeleton className="mt-3 h-10 w-14" />
                ) : (
                  <p className="mt-2 font-display text-5xl leading-none tabular-nums">{data[key]}</p>
                )}
                <p className="mt-2 text-xs text-muted">{context}</p>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function PendingApprovals() {
  const { data, isPending, isError, error, refetch } = useApprovals();
  const pending = data?.filter((approval) => approval.status === "pending") ?? [];

  return (
    <Card>
      <CardHeader
        title="Waiting for your decision"
        description="Sensitive actions pause here. Unanswered requests auto-reject after 15 minutes."
        action={
          <Link href="/app/approvals" className="shrink-0 text-sm font-medium hover:text-accent">
            View all
          </Link>
        }
      />
      {isPending && <ListSkeleton rows={2} />}
      {isError && <QueryError error={error} onRetry={() => refetch()} what="approvals" />}
      {data && pending.length === 0 && (
        <StatePanel
          icon={Inbox}
          title="Nothing waiting"
          description="When an agent needs approval for a sensitive action, it shows up here."
        />
      )}
      {pending.length > 0 && (
        <ul className="divide-y divide-line">
          {pending.map((approval) => (
            <li key={approval.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 px-5 py-4">
              <div className="min-w-0 flex-1">
                <p className="font-medium">{approval.action}</p>
                <p className="mt-0.5 truncate text-xs text-muted">
                  {formatCount(approval.affectedCount, approval.affectedLabel)} · {approval.workflowTitle}
                </p>
              </div>
              <RiskBadge level={approval.riskLevel} />
              <ExpiryCountdown expiresAt={approval.expiresAt} />
              <Link
                href={`/app/approvals#${approval.id}`}
                className={buttonStyles({ variant: "accent", size: "sm" })}
                aria-label={`Review: ${approval.action}`}
              >
                Review
                <ArrowRight aria-hidden="true" className="size-3.5" />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}

function RecentWorkflows() {
  const { data, isPending, isError, error, refetch } = useWorkflows();

  return (
    <Card>
      <CardHeader
        title="Recent workflows"
        action={
          <Link href="/app/workflows" className="shrink-0 text-sm font-medium hover:text-accent">
            View all
          </Link>
        }
      />
      {isPending && <ListSkeleton rows={4} />}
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
      {data && data.length > 0 && (
        <ul className="divide-y divide-line">
          {data.slice(0, RECENT_WORKFLOW_LIMIT).map((workflow) => (
            <WorkflowRow key={workflow.id} workflow={workflow} />
          ))}
        </ul>
      )}
    </Card>
  );
}

export function ListSkeleton({ rows }: { rows: number }) {
  return (
    <div role="status" aria-label="Loading" className="divide-y divide-line">
      {Array.from({ length: rows }, (_, index) => (
        <div key={index} className="flex items-center gap-4 px-5 py-4">
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-2/3" />
            <Skeleton className="h-3 w-1/3" />
          </div>
          <Skeleton className="h-6 w-24 rounded-full" />
        </div>
      ))}
    </div>
  );
}
