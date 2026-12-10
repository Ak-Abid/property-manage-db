import { Skeleton } from "@/components/ui/skeleton";

export function ListingsSkeleton() {
  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <Skeleton className="h-7 w-40" />
          <Skeleton className="h-4 w-32" />
        </div>
        <div className="flex gap-2">
          <Skeleton className="h-9 flex-1 rounded-pill sm:max-w-xs" />
          <Skeleton className="h-9 w-32 rounded-pill" />
        </div>
      </div>

      <div className="flex gap-2 overflow-hidden">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-9 w-24 shrink-0 rounded-pill" />
        ))}
      </div>

      <div className="flex items-center justify-between">
        <Skeleton className="h-7 w-28 rounded-pill" />
        <Skeleton className="h-8 w-16 rounded-pill" />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <Skeleton key={i} className="h-[270px] rounded-2xl" />
        ))}
      </div>
    </div>
  );
}
