"use client";

import { MetricCard } from "@/components/shared/metric-card";
import { StaggerChildren, StaggerItem } from "@/components/motion";
import type { TeamMetric } from "@/lib/agents-utils";

interface AgentPerformanceMetricsProps {
  metrics: TeamMetric[];
}

export function AgentPerformanceMetrics({
  metrics,
}: AgentPerformanceMetricsProps) {
  return (
    <StaggerChildren className="mb-5 grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
      {metrics.map((metric) => (
        <StaggerItem key={metric.id}>
          <MetricCard
            label={metric.label}
            value={metric.value}
            sublabel={metric.sublabel}
            variant={metric.variant}
          />
        </StaggerItem>
      ))}
    </StaggerChildren>
  );
}
