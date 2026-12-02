import { ArrowRight, BookOpen, GitPullRequest, Star } from "lucide-react";
import Link from "next/link";
import { buttonStyles } from "@/components/ui/button";
import { LINKS } from "@/lib/site";

const WAYS_TO_HELP = [
  { icon: Star, label: "Star and follow the repository", href: LINKS.repository },
  { icon: GitPullRequest, label: "Read the contributing guide", href: LINKS.contributing },
  { icon: BookOpen, label: "Review the architecture decisions", href: LINKS.decisions },
] as const;

export function OpenSource() {
  return (
    <section aria-labelledby="open-source-heading" className="border-t border-line">
      <div className="mx-auto w-full max-w-6xl px-6 py-24 sm:px-10">
        <div className="reveal relative overflow-hidden rounded-3xl bg-ink px-8 py-14 text-paper sm:px-14">
          <div
            aria-hidden="true"
            className="absolute -right-24 -top-24 size-72 rounded-full border-[28px] border-accent/30"
          />
          <p className="text-xs font-medium tracking-widest text-paper/75 uppercase">Open source · MIT</p>
          <h2
            id="open-source-heading"
            className="mt-4 max-w-2xl font-display text-4xl leading-[1.05] tracking-tight text-balance sm:text-5xl"
          >
            Built in the open. Shaped by the people who use it.
          </h2>
          <p className="mt-5 max-w-xl text-pretty text-paper/70">
            Ideas, bug reports and pull requests are welcome, from Rust and Python to prompts and evaluation.
          </p>
          <ul className="mt-10 grid gap-3 sm:grid-cols-3">
            {WAYS_TO_HELP.map(({ icon: Icon, label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  rel="noopener noreferrer"
                  className="group flex h-full items-center gap-3 rounded-2xl border border-paper/15 px-4 py-4 text-sm transition-colors hover:border-paper/40 hover:bg-paper/5"
                >
                  <Icon aria-hidden="true" className="size-4 shrink-0 text-accent" />
                  <span className="flex-1">{label}</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 shrink-0 opacity-50 transition-transform group-hover:translate-x-0.5 group-hover:opacity-100"
                  />
                </a>
              </li>
            ))}
          </ul>
          <Link
            href="/app"
            className={buttonStyles({ variant: "accent", size: "lg", className: "mt-10" })}
          >
            Try the product preview
          </Link>
        </div>
      </div>
    </section>
  );
}
