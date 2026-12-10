"use client";

import {
  Area,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { ChartLegend, ChartTooltip } from "@/components/charts/chart-primitives";
import type { MonthlyGrowthPoint } from "@/types";
import {
  CHART_ANIMATION,
  CHART_MARGIN,
  formatChartCurrency,
  useChartTheme,
} from "@/lib/chart-theme";
import { cn } from "@/lib/utils";

interface MonthlyGrowthChartProps {
  data: MonthlyGrowthPoint[];
  activeMonthIndex?: number;
  height?: number;
  className?: string;
  showLegend?: boolean;
}

export function MonthlyGrowthChart({
  data,
  activeMonthIndex = 5,
  height = 200,
  className,
  showLegend = true,
}: MonthlyGrowthChartProps) {
  const theme = useChartTheme();

  return (
    <div className={cn("w-full", className)}>
      {showLegend && (
        <ChartLegend
          className="mb-3 justify-end"
          items={[
            { label: "Growth %", color: theme.accent },
            { label: "Revenue", color: theme.primary },
          ]}
        />
      )}

      <ResponsiveContainer width="100%" height={height}>
        <ComposedChart data={data} margin={{ ...CHART_MARGIN, left: 0, right: 4 }}>
          <defs>
            <linearGradient id="growthAreaGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={theme.accent} stopOpacity={0.2} />
              <stop offset="100%" stopColor={theme.accent} stopOpacity={0} />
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
            yAxisId="growth"
            axisLine={false}
            tickLine={false}
            tick={{ fill: theme.muted, fontSize: 10 }}
            tickFormatter={(value) => `${value}%`}
            width={36}
            domain={[0, "auto"]}
          />
          <YAxis
            yAxisId="revenue"
            orientation="right"
            axisLine={false}
            tickLine={false}
            tick={{ fill: theme.muted, fontSize: 10 }}
            tickFormatter={(value) => formatChartCurrency(Number(value), true)}
            width={42}
            domain={[0, "auto"]}
          />
          <Tooltip
            cursor={{ stroke: theme.border, strokeDasharray: "4 4" }}
            content={
              <ChartTooltip
                valueFormatter={(value, name) => {
                  if (name === "Growth %") return `${value}%`;
                  return formatChartCurrency(value);
                }}
                labelFormatter={(label) => `${label} 2026`}
              />
            }
          />
          <Area
            yAxisId="growth"
            type="monotone"
            dataKey="growth"
            name="Growth %"
            stroke={theme.accent}
            strokeWidth={2}
            fill="url(#growthAreaGradient)"
            dot={(props) => {
              const { cx, cy, payload } = props;
              if (payload.monthIndex !== activeMonthIndex) return <g />;
              return (
                <circle
                  cx={cx}
                  cy={cy}
                  r={4}
                  fill={theme.accent}
                  stroke={theme.card}
                  strokeWidth={2}
                />
              );
            }}
            animationDuration={CHART_ANIMATION.duration}
          />
          <Line
            yAxisId="revenue"
            type="monotone"
            dataKey="revenue"
            name="Revenue"
            stroke={theme.primary}
            strokeWidth={2}
            dot={false}
            animationDuration={CHART_ANIMATION.duration}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
