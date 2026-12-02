import { cn } from "@/lib/cn";

type SkeletonProps = {
  className?: string;
};

/** Placeholder shaped like the content it stands in for; hidden from assistive tech. */
export function Skeleton({ className }: SkeletonProps) {
  return <div aria-hidden="true" className={cn("animate-pulse rounded-lg bg-sunken", className)} />;
}
