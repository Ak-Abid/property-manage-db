import { Skeleton } from "@/components/ui/skeleton";

export function DashboardSkeleton() {
  return (
    <div className="space-y-4">
      {/* Row 1: KPI + Hero */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="grid grid-cols-2 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="min-h-[130px] rounded-2xl" />
          ))}
        </div>
        <Skeleton className="min-h-[240px] rounded-2xl" />
      </div>

      {/* Row 2: Revenue + Property Objects */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Skeleton className="min-h-[320px] rounded-2xl" />
        <Skeleton className="min-h-[320px] rounded-2xl" />
      </div>

      {/* Row 3: Activity + Agents + Notifications */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="min-h-[360px] rounded-2xl" />
        ))}
      </div>

      {/* Row 4: Table + Map */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Skeleton className="min-h-[400px] rounded-2xl lg:col-span-2" />
        <Skeleton className="min-h-[320px] rounded-2xl" />
      </div>
    </div>
  );
}
