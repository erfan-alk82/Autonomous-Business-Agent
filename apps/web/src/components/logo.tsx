import Link from "next/link";
import { cn } from "@/lib/cn";

type LogoProps = {
  href?: string;
  className?: string;
};

/** Wordmark: a square "gate" glyph, echoing the approval checkpoint. */
export function Logo({ href = "/", className }: LogoProps) {
  return (
    <Link href={href} className={cn("group inline-flex items-center gap-2.5 rounded-md", className)}>
      <span
        aria-hidden="true"
        className="relative flex size-7 items-center justify-center rounded-lg bg-ink text-paper transition-transform duration-300 group-hover:rotate-6"
      >
        <span className="size-2.5 rounded-[3px] border-2 border-current" />
        <span className="absolute -right-0.5 -top-0.5 size-2 rounded-full bg-accent ring-2 ring-paper" />
      </span>
      <span className="text-sm font-semibold tracking-tight">
        Autonomous <span className="font-normal text-muted">Business Agent</span>
      </span>
    </Link>
  );
}
