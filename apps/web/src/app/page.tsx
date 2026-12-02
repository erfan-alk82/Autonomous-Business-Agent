type Stage = {
  step: string;
  title: string;
  description: string;
  isHumanGate: boolean;
};

const STAGES: readonly Stage[] = [
  {
    step: "01",
    title: "Plan",
    description:
      "Describe a business task in plain language. Agents draft a structured plan — a proposal, never a command.",
    isHumanGate: false,
  },
  {
    step: "02",
    title: "Approve",
    description:
      "Sensitive actions stop and wait for you. Nothing that matters runs without an explicit human decision.",
    isHumanGate: true,
  },
  {
    step: "03",
    title: "Execute",
    description:
      "Approved steps run through controlled, audited tools, with every decision traceable end to end.",
    isHumanGate: false,
  },
];

const REPOSITORY_URL =
  "https://github.com/erfan-alk82/Autonomous-Business-Agent";

export default function ComingSoonPage() {
  return (
    <div className="bg-grid flex flex-1 flex-col">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 pt-8 sm:px-10">
        <span className="text-sm font-medium tracking-tight">
          Autonomous Business Agent
        </span>
        <span className="inline-flex items-center gap-2 text-xs tracking-widest text-muted uppercase">
          <span aria-hidden="true" className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:animate-none" />
            <span className="relative inline-flex size-2 rounded-full bg-accent" />
          </span>
          In development
        </span>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-6 py-20 sm:px-10">
        <section aria-labelledby="hero-heading">
          <p className="text-xs tracking-widest text-muted uppercase">
            Coming soon
          </p>
          <h1
            id="hero-heading"
            className="mt-6 max-w-4xl font-display text-5xl leading-[0.95] tracking-tight text-balance sm:text-7xl lg:text-8xl"
          >
            Agents that do the work.{" "}
            <em className="text-accent">You</em> make the calls.
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-pretty text-muted">
            An open-source platform where AI agents plan, analyze, and act on
            business workflows — with explicit approval for anything that
            matters.
          </p>
        </section>

        <section aria-label="How it will work" className="mt-20">
          <ol className="grid border-t border-ink sm:grid-cols-3">
            {STAGES.map(({ step, title, description, isHumanGate }) => (
              <li
                key={step}
                className="border-b border-line py-6 sm:border-b-0 sm:py-8 sm:pr-8 sm:not-first:border-l sm:not-first:pl-8"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h2 className="font-display text-3xl">{title}</h2>
                  <span className="text-xs text-muted tabular-nums">
                    {step}
                  </span>
                </div>
                {isHumanGate && (
                  <p className="mt-3 inline-block rounded-full bg-accent/10 px-2.5 py-0.5 text-xs font-medium text-accent">
                    Human in the loop
                  </p>
                )}
                <p className="mt-3 max-w-sm text-sm leading-6 text-muted">
                  {description}
                </p>
              </li>
            ))}
          </ol>
        </section>
      </main>

      <footer className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-6 pb-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-10">
        <span>Open source · MIT License</span>
        <a
          href={REPOSITORY_URL}
          className="rounded-sm underline decoration-line underline-offset-4 transition-colors hover:text-ink hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          Follow progress on GitHub
        </a>
      </footer>
    </div>
  );
}
