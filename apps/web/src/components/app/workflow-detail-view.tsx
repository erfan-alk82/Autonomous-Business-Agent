"use client";

import {
  ArrowLeft,
  Ban,
  CheckCircle2,
  Circle,
  CircleAlert,
  FileText,
  Hand,
  LoaderCircle,
  MinusCircle,
  Sparkles,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { buttonStyles } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuditEvents, useWorkflow } from "@/lib/api/queries";
import type { AuditEvent, PlanStep, StepStatus, Workflow } from "@/lib/api/schemas";
import { cn } from "@/lib/cn";
import { formatDateTime, formatRelative } from "@/lib/format";
import { useNow } from "@/lib/use-now";
import { PageHeader } from "./page-header";
import { QueryError } from "./query-states";
import { RiskBadge, StepStatusBadge, WorkflowStatusBadge } from "./status-badges";

const STEP_ICON: Record<StepStatus, { icon: LucideIcon; className: string }> = {
  pending: { icon: Circle, className: "text-line" },
  awaiting_approval: { icon: Hand, className: "text-accent" },
  running: { icon: LoaderCircle, className: "animate-spin text-info" },
  completed: { icon: CheckCircle2, className: "text-ok" },
  failed: { icon: CircleAlert, className: "text-danger" },
  skipped: { icon: MinusCircle, className: "text-muted" },
};

export function WorkflowDetailView({ id }: { id: string }) {
  const { data: workflow, isPending, isError, error, refetch } = useWorkflow(id);

  if (isPending) return <DetailSkeleton />;
  if (isError) {
    return (
      <Card>
        <QueryError error={error} onRetry={() => refetch()} backHref="/app/workflows" backLabel="All workflows" what="this workflow" />
      </Card>
    );
  }

  const isLive = workflow.status === "planning" || workflow.status === "running";

  return (
    <>
      <PageHeader
        eyebrow={
          <Link href="/app/workflows" className="inline-flex items-center gap-1.5 hover:text-accent">
            <ArrowLeft aria-hidden="true" className="size-3.5" />
            All workflows
          </Link>
        }
        title={workflow.title}
        actions={
          workflow.reportId ? (
            <Link href={`/app/reports/${workflow.reportId}`} className={buttonStyles()}>
              <FileText aria-hidden="true" className="size-4" />
              Read the report
            </Link>
          ) : undefined
        }
      />

      <div className="grid gap-8 xl:grid-cols-[1.5fr_1fr]">
        <div className="space-y-6">
          <StatusCallout workflow={workflow} />
          <Card>
            <CardHeader
              title="Plan"
              description="Proposed by the agent, validated by policy. Safe steps run automatically."
              action={<WorkflowStatusBadge status={workflow.status} />}
            />
            {workflow.status === "planning" ? <PlanningPlaceholder /> : <StepList steps={workflow.steps} />}
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="p-5">
            <h2 className="text-sm font-semibold">Request</h2>
            <blockquote className="mt-3 border-l-2 border-line pl-4 text-sm leading-6 text-pretty">
              {workflow.request}
            </blockquote>
            <dl className="mt-5 grid grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-xs text-muted">Requested by</dt>
                <dd className="mt-0.5">{workflow.requestedBy}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Submitted</dt>
                <dd className="mt-0.5">
                  <time dateTime={workflow.createdAt}>{formatDateTime(workflow.createdAt)}</time>
                </dd>
              </div>
            </dl>
          </Card>
          <ActivityLog workflowId={workflow.id} isLive={isLive} />
        </div>
      </div>
    </>
  );
}

function StatusCallout({ workflow }: { workflow: Workflow }) {
  const waitingStep = workflow.steps.find((step) => step.status === "awaiting_approval");
  const failedStep = workflow.steps.find((step) => step.status === "failed");

  if (workflow.status === "awaiting_approval" && waitingStep) {
    return (
      <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-accent/40 bg-accent/8 p-5">
        <Hand aria-hidden="true" className="size-5 shrink-0 text-accent" />
        <div className="min-w-0 flex-1">
          <p className="font-medium">Paused for your approval</p>
          <p className="mt-0.5 text-sm text-muted">
            “{waitingStep.title}” is sensitive. Earlier steps are done; nothing after this runs until you decide.
          </p>
        </div>
        <Link href="/app/approvals" className={buttonStyles({ variant: "accent" })}>
          Review request
        </Link>
      </div>
    );
  }
  if (workflow.status === "failed" && failedStep) {
    return (
      <div role="alert" className="flex items-start gap-4 rounded-2xl border border-danger/30 bg-danger/6 p-5">
        <CircleAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-danger" />
        <div>
          <p className="font-medium">Stopped at “{failedStep.title}”</p>
          <p className="mt-0.5 text-sm text-muted">
            {failedStep.output ?? "The tool reported an error."} Completed steps and their data are kept. Later
            steps did not run.
          </p>
        </div>
      </div>
    );
  }
  if (workflow.status === "rejected") {
    return (
      <div className="flex items-start gap-4 rounded-2xl border border-line bg-surface p-5">
        <Ban aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-muted" />
        <div>
          <p className="font-medium">Stopped before a sensitive step</p>
          <p className="mt-0.5 text-sm text-muted">
            The approval was rejected or expired, so nothing was sent or changed. You can submit a revised task.
          </p>
        </div>
      </div>
    );
  }
  return null;
}

function PlanningPlaceholder() {
  return (
    <div role="status" className="space-y-4 p-5">
      <p className="flex items-center gap-2 text-sm text-muted">
        <Sparkles aria-hidden="true" className="size-4 animate-pulse text-pending" />
        The agent is drafting a plan. The policy engine checks it before anything runs.
      </p>
      {Array.from({ length: 4 }, (_, index) => (
        <div key={index} className="flex items-center gap-3">
          <Skeleton className="size-5 rounded-full" />
          <Skeleton className="h-4 flex-1" />
        </div>
      ))}
    </div>
  );
}

function StepList({ steps }: { steps: readonly PlanStep[] }) {
  return (
    <ol className="relative px-5 py-3">
      {steps.map((step, index) => {
        const { icon: Icon, className } = STEP_ICON[step.status];
        const isLast = index === steps.length - 1;
        return (
          <li key={step.id} className="relative flex gap-4 pb-5 last:pb-2">
            {!isLast && <span aria-hidden="true" className="absolute top-7 bottom-1 left-[9.5px] w-px bg-line" />}
            <Icon aria-hidden="true" className={cn("relative mt-0.5 size-5 shrink-0 bg-surface", className)} />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <p className={cn("font-medium", step.status === "skipped" && "text-muted line-through decoration-line")}>
                  <span className="sr-only">Step {step.order}: </span>
                  {step.title}
                </p>
                {step.riskLevel !== "safe" && <RiskBadge level={step.riskLevel} />}
              </div>
              <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
                <code className="rounded bg-sunken px-1.5 py-0.5 font-mono text-[11px]">{step.tool}</code>
                <StepStatusBadge status={step.status} />
              </div>
              {step.output && <p className="mt-2 text-sm text-muted">{step.output}</p>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

const ACTOR_LABEL: Record<AuditEvent["actor"], string> = { agent: "Agent", user: "You", system: "System" };

function ActivityLog({ workflowId, isLive }: { workflowId: string; isLive: boolean }) {
  const { data, isPending } = useAuditEvents(workflowId, isLive);
  const now = useNow();

  return (
    <Card>
      <CardHeader title="Activity" description="Audit trail of every action and decision." />
      {isPending ? (
        <div className="space-y-3 p-5">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
        </div>
      ) : data && data.length > 0 ? (
        <ol className="divide-y divide-line">
          {data.map((event) => (
            <li key={event.id} className="flex gap-3 px-5 py-3 text-sm">
              <span className="w-14 shrink-0 text-xs font-medium text-muted">{ACTOR_LABEL[event.actor]}</span>
              <span className="min-w-0 flex-1">{event.message}</span>
              <time dateTime={event.at} title={formatDateTime(event.at)} className="shrink-0 text-xs text-muted">
                {formatRelative(event.at, now)}
              </time>
            </li>
          ))}
        </ol>
      ) : (
        <p className="px-5 py-6 text-sm text-muted">No activity recorded yet.</p>
      )}
    </Card>
  );
}

function DetailSkeleton() {
  return (
    <div role="status" aria-label="Loading workflow" className="space-y-6">
      <Skeleton className="h-4 w-28" />
      <Skeleton className="h-12 w-2/3" />
      <div className="grid gap-8 xl:grid-cols-[1.5fr_1fr]">
        <Skeleton className="h-96 rounded-2xl" />
        <Skeleton className="h-64 rounded-2xl" />
      </div>
    </div>
  );
}
