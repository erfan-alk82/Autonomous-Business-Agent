"use client";

import { ArrowRight, FileText } from "lucide-react";
import Link from "next/link";
import { buttonStyles } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { StatePanel } from "@/components/ui/state-panel";
import { useReports } from "@/lib/api/queries";
import { formatDateTime, formatRelative } from "@/lib/format";
import { useNow } from "@/lib/use-now";
import { PageHeader } from "./page-header";
import { QueryError } from "./query-states";

export function ReportsView() {
  const { data, isPending, isError, error, refetch } = useReports();
  const now = useNow();

  return (
    <>
      <PageHeader title="Reports" description="Results of completed workflows, with the evidence behind every finding." />

      {isPending && (
        <div role="status" aria-label="Loading reports" className="grid gap-4 md:grid-cols-2">
          <Skeleton className="h-56 rounded-2xl" />
          <Skeleton className="h-56 rounded-2xl" />
        </div>
      )}
      {isError && (
        <Card>
          <QueryError error={error} onRetry={() => refetch()} what="reports" />
        </Card>
      )}
      {data?.length === 0 && (
        <Card>
          <StatePanel
            icon={FileText}
            title="No reports yet"
            description="A report is compiled when a workflow completes."
            action={
              <Link href="/app/tasks/new" className={buttonStyles()}>
                Start a task
              </Link>
            }
          />
        </Card>
      )}
      {data && data.length > 0 && (
        <ul className="grid gap-4 md:grid-cols-2">
          {data.map((report) => (
            <li key={report.id}>
              <Link
                href={`/app/reports/${report.id}`}
                className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-ink/25"
              >
                <time dateTime={report.createdAt} title={formatDateTime(report.createdAt)} className="text-xs text-muted">
                  {formatRelative(report.createdAt, now)}
                </time>
                <h2 className="mt-2 font-display text-3xl leading-tight group-hover:text-accent">{report.title}</h2>
                <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted">{report.summary}</p>
                <div className="mt-auto flex items-center justify-between pt-6 text-sm">
                  <span className="text-muted">
                    {report.findings.length} findings · {report.recommendations.length} recommendations
                  </span>
                  <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
