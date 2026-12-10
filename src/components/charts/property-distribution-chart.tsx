"use client";

import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

import { ChartTooltip } from "@/components/charts/chart-primitives";
import type { PropertyMixSegment } from "@/types";
import {
  CHART_ANIMATION,
  getPropertyMixColor,
  useChartTheme,
} from "@/lib/chart-theme";
import { cn } from "@/lib/utils";

interface PropertyDistributionChartProps {
  data: PropertyMixSegment[];
  height?: number;
  className?: string;
  innerRadius?: number;
  outerRadius?: number;
}

export function PropertyDistributionChart({
  data,
  height = 220,
  className,
  innerRadius = 62,
  outerRadius = 88,
}: PropertyDistributionChartProps) {
  const theme = useChartTheme();
  const totalCount = data.reduce((sum, segment) => sum + segment.count, 0);

  return (
    <div className={cn("w-full", className)}>
      <div className="relative">
        <ResponsiveContainer width="100%" height={height}>
          <PieChart>
            <Pie
              data={data}
              dataKey="percentage"
              nameKey="label"
              cx="50%"
              cy="50%"
              innerRadius={innerRadius}
              outerRadius={outerRadius}
              paddingAngle={3}
              cornerRadius={4}
              stroke={theme.card}
              strokeWidth={2}
              animationDuration={CHART_ANIMATION.duration}
            >
              {data.map((segment) => (
                <Cell
                  key={segment.id}
                  fill={getPropertyMixColor(segment.color, theme)}
                />
              ))}
            </Pie>
            <Tooltip
              content={
                <ChartTooltip
                  valueFormatter={(value) => `${value}%`}
                  labelFormatter={(label) => String(label)}
                />
              }
            />
          </PieChart>
        </ResponsiveContainer>

        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <p className="text-2xl font-bold">{totalCount}</p>
          <p className="text-[10px] text-muted-foreground">Listings</p>
        </div>
      </div>

      <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
        {data.map((segment) => (
          <div
            key={segment.id}
            className="flex items-center justify-between rounded-xl bg-brand-bg/80 px-3 py-2 dark:bg-brand-tag/40"
          >
            <div className="flex items-center gap-2">
              <span
                className="size-2.5 rounded-sm"
                style={{
                  backgroundColor: getPropertyMixColor(segment.color, theme),
                }}
              />
              <span className="text-xs font-medium">{segment.label}</span>
            </div>
            <span className="text-xs font-bold text-brand-accent">
              {segment.percentage}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
