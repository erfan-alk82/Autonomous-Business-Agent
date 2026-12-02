import { Bot, Hand, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "./section-heading";

const STAGES = [
  {
    step: "01",
    title: "Plan",
    description: "Agents turn your request into a structured plan. It is a proposal, never a command.",
  },
  {
    step: "02",
    title: "Approve",
    description: "Every step that changes data or contacts people stops and waits for an explicit decision.",
    isHumanGate: true,
  },
  {
    step: "03",
    title: "Execute",
    description: "Approved steps run through controlled tools. Each call is logged with its inputs and result.",
  },
] as const;

type WalkthroughStep = {
  text: string;
  who: "you" | "agent" | "gate";
};

const WALKTHROUGH: readonly WalkthroughStep[] = [
  { text: "Understand the request", who: "agent" },
  { text: "Generate a structured execution plan", who: "agent" },
  { text: "Retrieve sales data for the last 30 days", who: "agent" },
  { text: "Identify inactive customers", who: "agent" },
  { text: "Analyze the decline and gather evidence", who: "agent" },
  { text: "Draft follow-up emails", who: "agent" },
  { text: "Approve sending emails to 38 customers", who: "gate" },
  { text: "Send the approved emails", who: "agent" },
  { text: "Deliver a report with supporting evidence", who: "you" },
];

const WHO_META = {
  agent: { icon: Bot, label: "Agent, automatic" },
  gate: { icon: Hand, label: "Your decision" },
  you: { icon: User, label: "Delivered to you" },
} as const;

export function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-heading" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto w-full max-w-6xl px-6 py-24 sm:px-10">
        <SectionHeading
          id="how-heading"
          eyebrow="How it works"
          title="Autonomy where it is safe. A human where it matters."
          description="The agent moves fast on reading and analysis, and slows down exactly where a mistake would be expensive."
        />

        <ol className="reveal mt-14 grid border-t border-ink sm:grid-cols-3">
          {STAGES.map((stage) => (
            <li
              key={stage.step}
              className="border-b border-line py-6 sm:border-b-0 sm:py-8 sm:pr-8 sm:not-first:border-l sm:not-first:pl-8"
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-3xl">{stage.title}</h3>
                <span className="text-xs text-muted tabular-nums">{stage.step}</span>
              </div>
              {"isHumanGate" in stage && (
                <Badge tone="accent" className="mt-3">
                  Human in the loop
                </Badge>
              )}
              <p className="mt-3 max-w-sm text-sm leading-6 text-muted">{stage.description}</p>
            </li>
          ))}
        </ol>

        <div className="reveal mt-20 grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <h3 className="font-display text-3xl leading-tight">One request, nine steps, one decision</h3>
            <blockquote className="mt-5 border-l-2 border-accent pl-4 text-lg leading-relaxed text-pretty">
              “Analyze our sales performance for the last 30 days, identify inactive customers, investigate
              possible reasons for the decline, and prepare an action plan.”
            </blockquote>
            <p className="mt-4 text-sm text-muted">The core use case from the project README.</p>
          </div>
          <ol className="divide-y divide-line rounded-2xl border border-line bg-surface">
            {WALKTHROUGH.map(({ text, who }, index) => {
              const { icon: Icon, label } = WHO_META[who];
              const isGate = who === "gate";
              return (
                <li
                  key={text}
                  className={isGate ? "flex items-center gap-4 bg-accent/8 px-5 py-3.5" : "flex items-center gap-4 px-5 py-3.5"}
                >
                  <span className="w-5 text-xs text-muted tabular-nums">{index + 1}</span>
                  <span className={isGate ? "flex-1 text-sm font-medium" : "flex-1 text-sm"}>{text}</span>
                  <span
                    className={
                      isGate
                        ? "inline-flex items-center gap-1.5 text-xs font-medium text-accent"
                        : "inline-flex items-center gap-1.5 text-xs text-muted"
                    }
                  >
                    <Icon aria-hidden="true" className="size-3.5" />
                    <span className="hidden sm:inline">{label}</span>
                    <span className="sr-only sm:hidden">{label}</span>
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
