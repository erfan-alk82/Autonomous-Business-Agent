import { ArrowDown } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { LINKS } from "@/lib/site";
import { SectionHeading } from "./section-heading";

type NodeProps = {
  name: string;
  tech: string;
  children: ReactNode;
  isEmphasized?: boolean;
  className?: string;
};

function Node({ name, tech, children, isEmphasized = false, className }: NodeProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border bg-surface p-5",
        isEmphasized ? "border-ink shadow-card" : "border-line",
        className,
      )}
    >
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="font-medium">{name}</h3>
        <span className="text-xs text-muted">{tech}</span>
      </div>
      <p className="mt-2 text-sm leading-6 text-muted">{children}</p>
    </div>
  );
}

function Connector({ label }: { label: string }) {
  return (
    <div className="flex items-center justify-center gap-2 py-2 text-xs text-muted" aria-hidden="true">
      <ArrowDown className="size-3.5" />
      {label}
    </div>
  );
}

export function Architecture() {
  return (
    <section id="architecture" aria-labelledby="architecture-heading" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto grid w-full max-w-6xl gap-14 px-6 py-24 sm:px-10 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <SectionHeading
            id="architecture-heading"
            eyebrow="Architecture"
            title="Rust holds the keys. Python does the thinking."
            description="A hybrid design keeps AI orchestration separate from authorization. The AI service can propose anything; only the Rust core can execute."
          />
          <ul className="reveal mt-8 space-y-3 text-sm">
            <li className="flex gap-3">
              <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-ink" />
              <span>
                <strong className="font-medium">Rust core</strong>
                <span className="text-muted"> owns workflow lifecycle, permissions, policy and tool execution.</span>
              </span>
            </li>
            <li className="flex gap-3">
              <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-ink" />
              <span>
                <strong className="font-medium">Python AI service</strong>
                <span className="text-muted"> owns LLM calls, LangGraph workflows, prompts and evaluation.</span>
              </span>
            </li>
            <li className="flex gap-3">
              <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-ink" />
              <span>
                <strong className="font-medium">PostgreSQL</strong>
                <span className="text-muted"> is the source of truth for workflows, approvals and the audit log.</span>
              </span>
            </li>
          </ul>
          <a
            href={LINKS.architecture}
            className="reveal mt-8 inline-block text-sm font-medium underline underline-offset-4 hover:text-accent"
            rel="noopener noreferrer"
          >
            Read the architecture overview
          </a>
        </div>

        <figure className="reveal" aria-label="Request flow through the system components">
          <Node name="Web app" tech="Next.js · TypeScript">
            Submit tasks, follow progress, approve actions and read reports.
          </Node>
          <Connector label="HTTPS" />
          <Node name="Core API" tech="Rust · Axum · Tokio" isEmphasized>
            Authenticates, validates plans against policy, pauses for approval and runs tools.
          </Node>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Connector label="plans" />
              <Node name="AI service" tech="Python · FastAPI">
                Turns requests into plans with LangGraph and LLM providers.
              </Node>
            </div>
            <div>
              <Connector label="state" />
              <Node name="PostgreSQL" tech="SQLx">
                Workflows, approvals and audit events.
              </Node>
            </div>
          </div>
          <Connector label="approved calls only" />
          <Node name="Tool runtime" tech="Rust · MCP" className="border-dashed">
            CRM, email, business data. Each integration is scoped and logged.
          </Node>
          <figcaption className="mt-4 text-xs text-muted">
            Simplified. Redis and background workers are added when the workload needs them.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
