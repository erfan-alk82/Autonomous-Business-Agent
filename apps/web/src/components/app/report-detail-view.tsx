"use client";

import { ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, Printer } from "lucide-react";
import Link from "next/link";
import { Button, buttonStyles } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useReport } from "@/lib/api/queries";
import type { Report } from "@/lib/api/schemas";
import { formatDateTime } from "@/lib/format";
import { PageHeader } from "./page-header";
import { QueryError } from "./query-states";

// Direction only. Whether "up" is good depends on the metric, so no green/red.
const TREND_ICON = { up: ArrowUpRight, down: ArrowDownRight, flat: ArrowRight } as const;
const TREND_LABEL = { up: "up", down: "down", flat: "unchanged" } as const;

export function ReportDetailView({ id }: { id: string }) {
  const { data: report, isPending, isError, error, refetch } = useReport(id);

  if (isPending) {
    return (
      <div role="status" aria-label="Loading report" className="space-y-6">
        <Skeleton className="h-12 w-2/3" />
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {Array.from({ length: 4 }, (_, index) => (
            <Skeleton key={index} className="h-28 rounded-2xl" />
          ))}
        </div>
        <Skeleton className="h-64 rounded-2xl" />
      </div>
    );
  }
  if (isError) {
    return (
      <Card>
        <QueryError error={error} onRetry={() => refetch()} backHref="/app/reports" backLabel="All reports" what="this report" />
      </Card>
    );
  }

  return (
    <article>
      <PageHeader
        eyebrow={
          <Link href="/app/reports" className="inline-flex items-center gap-1.5 hover:text-accent print:hidden">
            <ArrowLeft aria-hidden="true" className="size-3.5" />
            All reports
          </Link>
        }
        title={report.title}
        description={
          <>
            Compiled <time dateTime={report.createdAt}>{formatDateTime(report.createdAt)}</time>
          </>
        }
        actions={
          <div className="flex gap-2 print:hidden">
            <Link href={`/app/workflows/${report.workflowId}`} className={buttonStyles({ variant: "outline" })}>
              View workflow
            </Link>
            <Button variant="outline" onClick={() => window.print()}>
              <Printer aria-hidden="true" className="size-4" />
              Print report
            </Button>
          </div>
        }
      />

      <div className="space-y-8">
        <MetricTiles metrics={report.metrics} />

        <section aria-labelledby="summary-heading" className="max-w-3xl">
          <h2 id="summary-heading" className="text-xs font-medium tracking-widest text-muted uppercase">
            Summary
          </h2>
          <p className="mt-3 font-display text-2xl leading-snug text-pretty sm:text-3xl">{report.summary}</p>
        </section>

        <div className="grid gap-8 xl:grid-cols-[1.5fr_1fr]">
          <section aria-labelledby="findings-heading">
            <h2 id="findings-heading" className="mb-4 text-sm font-semibold">
              Findings
            </h2>
            <ol className="space-y-3">
              {report.findings.map((finding, index) => (
                <li key={finding.title} className="rounded-2xl border border-line bg-surface p-5">
                  <div className="flex gap-4">
                    <span className="font-display text-2xl leading-none text-muted tabular-nums">{index + 1}</span>
                    <div className="min-w-0">
                      <h3 className="font-medium">{finding.title}</h3>
                      <p className="mt-1.5 text-sm leading-6 text-muted">{finding.detail}</p>
                      <p className="mt-3 text-xs text-muted">
                        <span className="font-medium text-ink">Evidence: </span>
                        <code className="rounded bg-sunken px-1.5 py-0.5 font-mono text-[11px] break-words">
                          {finding.evidence}
                        </code>
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="recommendations-heading" className="h-fit rounded-2xl bg-ink p-6 text-paper">
            <h2 id="recommendations-heading" className="text-sm font-semibold">
              Recommended next steps
            </h2>
            <ul className="mt-4 space-y-3">
              {report.recommendations.map((recommendation) => (
                <li key={recommendation} className="flex gap-3 text-sm leading-6">
                  <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                  {recommendation}
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-paper/15 pt-4 text-xs leading-5 text-paper/60">
              Recommendations are suggestions. Acting on them starts a new task with its own approvals.
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}

function MetricTiles({ metrics }: { metrics: Report["metrics"] }) {
  return (
    <section aria-label="Key figures">
      <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {metrics.map((metric) => {
          const TrendIcon = TREND_ICON[metric.trend];
          return (
            <div key={metric.label} className="rounded-2xl border border-line bg-surface p-5">
              <dt className="text-sm text-muted">{metric.label}</dt>
              <dd className="mt-2 font-display text-4xl leading-none tabular-nums">{metric.value}</dd>
              {metric.change && (
                <dd className="mt-2 inline-flex items-center gap-1 text-xs text-muted tabular-nums">
                  <TrendIcon aria-hidden="true" className="size-3.5" />
                  <span className="sr-only">{TREND_LABEL[metric.trend]} </span>
                  {metric.change} vs previous period
                </dd>
              )}
            </div>
          );
        })}
      </dl>
    </section>
  );
}
