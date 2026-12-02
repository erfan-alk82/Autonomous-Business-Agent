import { cn } from "@/lib/cn";
import { LINKS } from "@/lib/site";
import { SectionHeading } from "./section-heading";

type Phase = {
  number: number;
  title: string;
  milestone: string;
  isCurrent?: boolean;
};

const PHASES: readonly Phase[] = [
  { number: 1, title: "Rust and Python foundation", milestone: "Both backend services run independently", isCurrent: true },
  { number: 2, title: "Backend and database", milestone: "Create and retrieve persisted workflows" },
  { number: 3, title: "LLM engineering", milestone: "Structured, validated plans from language models" },
  { number: 4, title: "Agent orchestration", milestone: "Stateful workflows with human approval checkpoints" },
  { number: 5, title: "Business integrations and MCP", milestone: "Controlled CRM, email and data tools" },
  { number: 6, title: "Production readiness", milestone: "Observability, evaluation and deployment" },
];

export function Roadmap() {
  return (
    <section id="roadmap" aria-labelledby="roadmap-heading" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto w-full max-w-6xl px-6 py-24 sm:px-10">
        <SectionHeading
          id="roadmap-heading"
          eyebrow="Roadmap"
          title="Built in six deliberate phases"
          description="A reliable foundation comes before advanced autonomy. Each phase ends with a working milestone."
        />
        <ol className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {PHASES.map((phase) => (
            <li
              key={phase.number}
              aria-current={phase.isCurrent ? "step" : undefined}
              className={cn("reveal relative bg-surface p-6", phase.isCurrent && "bg-paper")}
            >
              <div className="flex items-center justify-between">
                <span
                  aria-hidden="true"
                  className={cn(
                    "font-display text-5xl leading-none tabular-nums",
                    phase.isCurrent ? "text-accent" : "text-muted",
                  )}
                >
                  {phase.number.toString().padStart(2, "0")}
                </span>
                <span
                  className={cn(
                    "rounded-full px-2.5 py-0.5 text-xs font-medium",
                    phase.isCurrent ? "bg-accent/10 text-accent" : "bg-sunken text-muted",
                  )}
                >
                  {phase.isCurrent ? "In progress" : "Planned"}
                </span>
              </div>
              <h3 className="mt-6 font-medium">
                <span className="sr-only">Phase {phase.number}: </span>
                {phase.title}
              </h3>
              <p className="mt-1.5 text-sm leading-6 text-muted">{phase.milestone}</p>
            </li>
          ))}
        </ol>
        <a
          href={LINKS.roadmap}
          className="mt-8 inline-block text-sm font-medium underline underline-offset-4 hover:text-accent"
          rel="noopener noreferrer"
        >
          See the detailed roadmap
        </a>
      </div>
    </section>
  );
}
