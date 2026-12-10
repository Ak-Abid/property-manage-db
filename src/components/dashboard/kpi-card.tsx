import { MetricCard } from "@/components/shared/metric-card";
import { Badge } from "@/components/ui/badge";
import type { KpiMetric } from "@/types";
import { cn } from "@/lib/utils";

interface KpiCardProps {
  metric: KpiMetric;
  prefix?: string;
  suffix?: string;
}

export function KpiCard({
  metric,
  prefix = "$",
  suffix,
}: KpiCardProps) {
  const isCurrency =
    metric.id === "kpi-sold" || metric.id === "kpi-rented";
  const showChange = metric.changePercent > 0;
  const changeColor =
    metric.changeDirection === "up"
      ? "text-green-600 bg-green-50 dark:bg-green-950"
      : "text-amber-600 bg-amber-50 dark:bg-amber-950";

  const value = (
    <div className="flex items-baseline gap-1">
      {isCurrency && (
        <span
          className={cn(
            "text-sm font-light",
            metric.variant === "default"
              ? "text-muted-foreground"
              : "opacity-70",
          )}
        >
          {prefix}
        </span>
      )}
      <span>
        {metric.formattedValue}
        {metric.id === "kpi-dom" && (
          <span className="text-base font-normal">d</span>
        )}
        {suffix}
      </span>
    </div>
  );

  const badge =
    showChange && metric.id !== "kpi-listings" ? (
      <Badge
        variant="secondary"
        className={cn(
          "rounded-pill px-2 py-0 text-[10px] font-semibold",
          metric.variant === "default"
            ? changeColor
            : "bg-white/20 text-white",
        )}
      >
        {metric.changeDirection === "up" ? "+" : "-"}
        {metric.changePercent}%
      </Badge>
    ) : undefined;

  return (
    <MetricCard
      label={metric.label}
      value={value}
      sublabel={metric.comparisonLabel}
      variant={metric.variant}
      badge={badge}
      progressPercent={metric.progressPercent}
      progressVariant={metric.id === "kpi-sold" ? "primary" : "accent"}
      minHeight="min-h-[130px]"
    />
  );
}
