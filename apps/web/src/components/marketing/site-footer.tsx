import Link from "next/link";
import { Logo } from "@/components/logo";
import { LINKS, MARKETING_NAV } from "@/lib/site";

const PROJECT_LINKS = [
  { href: LINKS.repository, label: "GitHub repository" },
  { href: LINKS.contributing, label: "Contributing guide" },
  { href: LINKS.security, label: "Security policy" },
  { href: LINKS.decisions, label: "Architecture decisions" },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 py-12 sm:grid-cols-[1.5fr_1fr_1fr] sm:px-10">
        <div className="max-w-xs">
          <Logo />
          <p className="mt-4 text-sm leading-6 text-muted">
            Open-source business workflow automation, built in the open with Rust, Python and agentic AI.
          </p>
        </div>
        <nav aria-label="Site">
          <h2 className="text-xs font-medium tracking-widest text-muted uppercase">Explore</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {MARKETING_NAV.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className="hover:text-accent">
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/app" className="hover:text-accent">
                Product preview
              </Link>
            </li>
          </ul>
        </nav>
        <nav aria-label="Project">
          <h2 className="text-xs font-medium tracking-widest text-muted uppercase">Project</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {PROJECT_LINKS.map(({ href, label }) => (
              <li key={href}>
                <a href={href} className="hover:text-accent" rel="noopener noreferrer">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 border-t border-line px-6 py-6 text-xs text-muted sm:flex-row sm:justify-between sm:px-10">
        <span>
          Released under the{" "}
          <a href={LINKS.license} className="underline underline-offset-4 hover:text-ink" rel="noopener noreferrer">
            MIT License
          </a>
        </span>
        <span>Early development: APIs and design may change before the first stable release</span>
      </div>
    </footer>
  );
}
