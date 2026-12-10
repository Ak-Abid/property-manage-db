import { Skeleton } from "@/components/ui/skeleton";

export function MessagesSkeleton() {
  return (
    <div className="grid h-[min(620px,calc(100dvh-14rem))] grid-cols-1 gap-4 md:grid-cols-3">
      <Skeleton className="h-full rounded-2xl" />
      <Skeleton className="h-full rounded-2xl md:col-span-2" />
    </div>
  );
}
