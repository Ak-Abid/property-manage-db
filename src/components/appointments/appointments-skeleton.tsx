import { Skeleton } from "@/components/ui/skeleton";

export function AppointmentsSkeleton() {
  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <Skeleton className="h-7 w-40" />
          <Skeleton className="h-4 w-48" />
        </div>
        <Skeleton className="h-9 w-40 rounded-pill" />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Skeleton className="h-[380px] rounded-2xl" />

        <div className="space-y-3 lg:col-span-2">
          <Skeleton className="h-[380px] rounded-2xl" />
        </div>
      </div>
    </div>
  );
}
