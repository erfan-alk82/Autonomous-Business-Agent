import { FileSearch, Gauge, KeyRound, ListChecks, ScrollText, ShieldAlert, Timer } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";
import { LINKS } from "@/lib/site";
import { SectionHeading } from "./section-heading";

type Principle = {
  icon: LucideIcon;
  title: string;
  description: string;
  className?: string;
};

const PRINCIPLES: readonly Principle[] = [
  {
    icon: ListChecks,
    title: "Plans are proposals, not commands",
    description:
      "The language model suggests what to do. The Rust core validates every step against policy and authorizes it before anything runs.",
    className: "sm:col-span-2",
  },
  {
    icon: KeyRound,
    title: "Least-privilege tools",
    description: "Each tool gets only the access it needs, through controlled integrations.",
  },
  {
    icon: Timer,
    title: "Approvals expire",
    description: "An unanswered approval auto-rejects after 15 minutes. Silence never means yes.",
  },
  {
    icon: ScrollText,
    title: "Every call is auditable",
    description: "Tool calls are logged with inputs, outputs, timing and who approved them.",
  },
  {
    icon: ShieldAlert,
    title: "Built against prompt injection",
    description:
      "Untrusted content is treated as data. Instructions hidden in emails or documents cannot authorize actions.",
    className: "sm:col-span-2",
  },
  {
    icon: Gauge,
    title: "Execution limits",
    description: "Iteration caps, timeouts and cost limits stop runaway agents.",
  },
  {
    icon: FileSearch,
    title: "Evidence with every claim",
    description: "Reports link each finding to the query or tool call that produced it.",
  },
];

const RISK_TIERS = [
  { label: "Safe", detail: "Read-only retrieval and analysis", outcome: "Runs automatically", tone: "text-ok" },
  {
    label: "Sensitive",
    detail: "Data changes, external messages, money",
    outcome: "Needs your approval",
    tone: "text-accent",
  },
  { label: "Dangerous", detail: "Deleting production data, arbitrary code", outcome: "Forbidden", tone: "text-danger" },
] as const;

export function Safety() {
  return (
    <section id="safety" aria-labelledby="safety-heading" className="scroll-mt-20 border-t border-line bg-sunken/60">
      <div className="mx-auto w-full max-w-6xl px-6 py-24 sm:px-10">
        <SectionHeading
          id="safety-heading"
          eyebrow="Safety by design"
          title="Security is a requirement, not a feature"
          description="Autonomy is only useful if you can trust it. These rules are enforced in code, not left to the model's judgment."
        />

        <div className="reveal mt-14 overflow-hidden rounded-2xl border border-line bg-surface">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">How actions are handled by risk level</caption>
            <thead className="border-b border-line text-xs text-muted">
              <tr>
                <th scope="col" className="px-5 py-3 font-medium">
                  Risk level
                </th>
                <th scope="col" className="hidden px-5 py-3 font-medium sm:table-cell">
                  Examples
                </th>
                <th scope="col" className="px-5 py-3 text-right font-medium">
                  What happens
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {RISK_TIERS.map((tier) => (
                <tr key={tier.label}>
                  <th scope="row" className={cn("px-5 py-4 font-display text-2xl font-normal", tier.tone)}>
                    {tier.label}
                  </th>
                  <td className="hidden px-5 py-4 text-muted sm:table-cell">{tier.detail}</td>
                  <td className="px-5 py-4 text-right font-medium">{tier.outcome}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PRINCIPLES.map(({ icon: Icon, title, description, className }) => (
            <li
              key={title}
              className={cn(
                "reveal group rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-ink/25",
                className,
              )}
            >
              <Icon aria-hidden="true" className="size-5 text-muted transition-colors group-hover:text-accent" />
              <h3 className="mt-4 font-medium">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{description}</p>
            </li>
          ))}
        </ul>

        <p className="reveal mt-8 text-sm text-muted">
          Found a vulnerability? Please follow the{" "}
          <a href={LINKS.security} className="font-medium text-ink underline underline-offset-4 hover:text-accent" rel="noopener noreferrer">
            security policy
          </a>{" "}
          instead of opening a public issue.
        </p>
      </div>
    </section>
  );
}
