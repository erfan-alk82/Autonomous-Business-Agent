import { Skeleton } from "@/components/ui/skeleton";

export default function ReportLoading() {
  return (
    <div role="status" aria-label="Loading report" className="space-y-6">
      <Skeleton className="h-12 w-2/3" />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <Skeleton key={index} className="h-28 rounded-2xl" />
        ))}
      </div>
      <Skeleton className="h-64 rounded-2xl" />
    </div>
  );
}
