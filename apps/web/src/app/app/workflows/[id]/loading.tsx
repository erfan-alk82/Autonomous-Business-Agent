import { Skeleton } from "@/components/ui/skeleton";

export default function WorkflowLoading() {
  return (
    <div role="status" aria-label="Loading workflow" className="space-y-6">
      <Skeleton className="h-4 w-28" />
      <Skeleton className="h-12 w-2/3" />
      <div className="grid gap-8 xl:grid-cols-[1.5fr_1fr]">
        <Skeleton className="h-96 rounded-2xl" />
        <Skeleton className="h-64 rounded-2xl" />
      </div>
    </div>
  );
}
