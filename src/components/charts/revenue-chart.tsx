"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { ChartLegend, ChartTooltip } from "@/components/charts/chart-primitives";
import type { MonthlyRevenue } from "@/types";
import {
  CHART_ANIMATION,
  CHART_MARGIN,
  useChartTheme,
} from "@/lib/chart-theme";
import { cn } from "@/lib/utils";

interface RevenueChartProps {
  data: MonthlyRevenue[];
  activeMonthIndex?: number;
  height?: number;
  className?: string;
  showLegend?: boolean;
}

export function RevenueChart({
  data,
  activeMonthIndex = 5,
  height = 180,
  className,
  showLegend = true,
}: RevenueChartProps) {
  const theme = useChartTheme();

  return (
    <div className={cn("w-full", className)}>
      {showLegend && (
        <ChartLegend
          className="mb-3 justify-end"
          items={[
            { label: "Sales", color: theme.primary },
            { label: "Rentals", color: theme.accent },
          ]}
        />
      )}

      <ResponsiveContainer width="100%" height={height}>
        <BarChart data={data} margin={CHART_MARGIN} barGap={2} barCategoryGap="18%">
          <CartesianGrid
            vertical={false}
            stroke={theme.grid}
            strokeDasharray="4 4"
          />
          <XAxis
            dataKey="month"
            axisLine={false}
            tickLine={false}
            tick={{ fill: theme.muted, fontSize: 10 }}
            dy={8}
          />
          <YAxis hide domain={[0, 100]} />
          <Tooltip
            cursor={{ fill: theme.quaternary, opacity: 0.5 }}
            content={
              <ChartTooltip
                valueFormatter={(value) => `${value}%`}
                labelFormatter={(label) => `${label} 2026`}
              />
            }
          />
          <Bar
            dataKey="sales"
            name="Sales"
            radius={[4, 4, 0, 0]}
            maxBarSize={14}
            animationDuration={CHART_ANIMATION.duration}
          >
            {data.map((entry) => (
              <Cell
                key={`sales-${entry.month}`}
                fill={
                  entry.monthIndex === activeMonthIndex
                    ? theme.primary
                    : theme.tertiary
                }
              />
            ))}
          </Bar>
          <Bar
            dataKey="rentals"
            name="Rentals"
            radius={[4, 4, 0, 0]}
            maxBarSize={14}
            animationDuration={CHART_ANIMATION.duration}
          >
            {data.map((entry) => (
              <Cell
                key={`rentals-${entry.month}`}
                fill={
                  entry.monthIndex === activeMonthIndex
                    ? theme.accent
                    : theme.quaternary
                }
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
