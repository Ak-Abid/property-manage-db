"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { ChartLegend, ChartTooltip } from "@/components/charts/chart-primitives";
import type { MonthlySalesPoint } from "@/types";
import {
  CHART_ANIMATION,
  CHART_MARGIN,
  formatChartCurrency,
  useChartTheme,
} from "@/lib/chart-theme";
import { cn } from "@/lib/utils";

interface SalesChartProps {
  data: MonthlySalesPoint[];
  activeMonthIndex?: number;
  height?: number;
  className?: string;
  showLegend?: boolean;
}

export function SalesChart({
  data,
  activeMonthIndex = 5,
  height = 200,
  className,
  showLegend = true,
}: SalesChartProps) {
  const theme = useChartTheme();

  return (
    <div className={cn("w-full", className)}>
      {showLegend && (
        <ChartLegend
          className="mb-3 justify-end"
          items={[
            { label: "Sales", color: theme.primary },
            { label: "Target", color: theme.accent },
          ]}
        />
      )}

      <ResponsiveContainer width="100%" height={height}>
        <AreaChart data={data} margin={{ ...CHART_MARGIN, left: 0 }}>
          <defs>
            <linearGradient id="salesAreaGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={theme.primary} stopOpacity={0.18} />
              <stop offset="100%" stopColor={theme.primary} stopOpacity={0} />
            </linearGradient>
          </defs>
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
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: theme.muted, fontSize: 10 }}
            tickFormatter={(value) => formatChartCurrency(Number(value), true)}
            width={42}
          />
          <Tooltip
            cursor={{ stroke: theme.border, strokeDasharray: "4 4" }}
            content={
              <ChartTooltip
                valueFormatter={(value) => formatChartCurrency(value)}
                labelFormatter={(label) => `${label} 2026`}
              />
            }
          />
          <Area
            type="monotone"
            dataKey="sales"
            name="Sales"
            stroke={theme.primary}
            strokeWidth={2}
            fill="url(#salesAreaGradient)"
            dot={(props) => {
              const { cx, cy, payload } = props;
              if (payload.monthIndex !== activeMonthIndex) return <g />;
              return (
                <circle
                  cx={cx}
                  cy={cy}
                  r={4}
                  fill={theme.primary}
                  stroke={theme.card}
                  strokeWidth={2}
                />
              );
            }}
            activeDot={{
              r: 5,
              fill: theme.primary,
              stroke: theme.card,
              strokeWidth: 2,
            }}
            animationDuration={CHART_ANIMATION.duration}
          />
          <Line
            type="monotone"
            dataKey="target"
            name="Target"
            stroke={theme.accent}
            strokeWidth={2}
            strokeDasharray="5 5"
            dot={false}
            animationDuration={CHART_ANIMATION.duration}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
