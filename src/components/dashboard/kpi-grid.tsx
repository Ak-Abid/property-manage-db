import { StaggerChildren, StaggerItem } from "@/components/motion";
import type { KpiMetric } from "@/types";

import { KpiCard } from "./kpi-card";

interface KpiGridProps {
  metrics: KpiMetric[];
}

export function KpiGrid({ metrics }: KpiGridProps) {
  return (
    <StaggerChildren className="grid grid-cols-2 gap-4">
      {metrics.map((metric) => (
        <StaggerItem key={metric.id}>
          <KpiCard metric={metric} />
        </StaggerItem>
      ))}
    </StaggerChildren>
  );
}
