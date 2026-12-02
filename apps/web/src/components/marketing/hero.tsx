import { ArrowRight, Check, Clock, Mail, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { buttonStyles } from "@/components/ui/button";
import { LINKS } from "@/lib/site";

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="bg-grid overflow-x-clip">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-16 px-6 pt-16 pb-24 sm:px-10 lg:grid-cols-[1.15fr_1fr] lg:pt-24">
        <div className="animate-rise">
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-xs text-muted">
            <span aria-hidden="true" className="size-1.5 animate-pulse-dot rounded-full bg-accent" />
            In development · Phase 1 of 6
          </p>
          <h1
            id="hero-heading"
            className="mt-6 font-display text-5xl leading-[0.95] tracking-tight text-balance sm:text-7xl"
          >
            Agents that do the work. <em className="text-accent">You</em> make the calls.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-muted">
            Describe a business task in plain language. AI agents plan it, gather the data and analyze it,
            then stop and ask before anything that changes records or contacts people.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link href="/app" className={buttonStyles({ size: "lg" })}>
              Explore the product preview
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
            <a href={LINKS.repository} className={buttonStyles({ variant: "outline", size: "lg" })} rel="noopener noreferrer">
              View on GitHub
            </a>
          </div>
          <p className="mt-4 text-xs text-muted">The preview runs on mock data in your browser. Nothing is sent anywhere.</p>
        </div>

        <ApprovalPreview />
      </div>
    </section>
  );
}

/** Static illustration of the approval gate, built from the real UI parts. */
function ApprovalPreview() {
  return (
    <figure aria-label="Example approval request" className="relative mx-auto w-full max-w-md animate-rise [animation-delay:150ms]">
      <div
        aria-hidden="true"
        className="absolute -inset-x-6 top-10 -bottom-6 -z-10 rotate-2 rounded-3xl border border-line bg-sunken"
      />
      <div className="rounded-3xl border border-line bg-surface p-6 shadow-card">
        <div className="flex items-center justify-between gap-3">
          <Badge tone="accent" dot="pulse">
            Waiting for you
          </Badge>
          <span className="inline-flex items-center gap-1.5 text-xs text-muted tabular-nums">
            <Clock aria-hidden="true" className="size-3.5" />
            Auto-rejects in 12:04
          </span>
        </div>
        <p className="mt-5 text-xs text-muted">Sales performance review — last 30 days</p>
        <h2 className="mt-1 flex items-center gap-2 font-display text-3xl leading-tight">
          <Mail aria-hidden="true" className="size-5 shrink-0 text-accent" />
          Send re-engagement emails
        </h2>
        <dl className="mt-5 grid grid-cols-2 gap-4 rounded-2xl bg-sunken p-4 text-sm">
          <div>
            <dt className="text-xs text-muted">Affects</dt>
            <dd className="mt-0.5 font-medium">38 customers</dd>
          </div>
          <div>
            <dt className="text-xs text-muted">Risk</dt>
            <dd className="mt-0.5 font-medium text-accent">Sensitive</dd>
          </div>
          <div className="col-span-2">
            <dt className="text-xs text-muted">Why the agent proposes it</dt>
            <dd className="mt-0.5 leading-6">
              No orders in 45+ days. A similar check-in recovered 22% of accounts last quarter.
            </dd>
          </div>
        </dl>
        <div className="mt-5 flex gap-2" aria-hidden="true">
          <span className={buttonStyles({ variant: "outline", className: "flex-1" })}>Reject</span>
          <span className={buttonStyles({ variant: "accent", className: "flex-1" })}>
            <Check className="size-4" />
            Approve and send
          </span>
        </div>
      </div>
      <figcaption className="mt-8 flex items-center justify-center gap-2 text-xs text-muted">
        <ShieldCheck aria-hidden="true" className="size-3.5 text-ok" />
        5 safe steps ran automatically before this point
      </figcaption>
    </figure>
  );
}
