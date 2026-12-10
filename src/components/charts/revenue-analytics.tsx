"use client";

import { ChevronDown } from "lucide-react";

import { RevenueChart } from "@/components/charts/revenue-chart";
import { MotionCard } from "@/components/motion";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { MonthlyRevenue, RevenueSummary } from "@/types";

interface RevenueAnalyticsProps {
  data: MonthlyRevenue[];
  summary: RevenueSummary;
}

export function RevenueAnalytics({ data, summary }: RevenueAnalyticsProps) {
  const activeMonthIndex = 5;

  return (
    <MotionCard hover className="h-full">
    <Card className="h-full border-0 shadow-card ring-foreground/10">
      <CardHeader className="pb-2">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <CardTitle className="text-md">Revenue Analytics</CardTitle>
            <CardDescription>Monthly overview — 2026</CardDescription>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="h-7 rounded-pill text-xs"
          >
            2026
            <ChevronDown className="size-3" />
          </Button>
        </div>
        <div className="mt-2 flex items-baseline gap-1">
          <span className="text-sm font-light text-muted-foreground">$</span>
          <span className="text-metric">{summary.formattedTotal}</span>
        </div>
        <p className="text-xs text-muted-foreground">
          This month —{" "}
          <span className="font-medium text-green-600 dark:text-green-400">
            ↑ {summary.changePercent}%
          </span>
        </p>
      </CardHeader>
      <CardContent>
        <RevenueChart
          data={data}
          activeMonthIndex={activeMonthIndex}
          showLegend={false}
        />

        <div className="mt-4 grid grid-cols-2 gap-4 border-t border-brand-border-subtle pt-4 sm:grid-cols-4">
          <div>
            <p className="text-xs text-muted-foreground">Peak Month</p>
            <p className="text-sm font-bold">{summary.peakMonth}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Avg Monthly</p>
            <p className="text-sm font-bold">
              ${summary.avgMonthly.toLocaleString()}
            </p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">YTD Total</p>
            <p className="text-sm font-bold">
              ${summary.ytdTotal.toLocaleString()}
            </p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Growth YoY</p>
            <p className="text-sm font-bold text-green-600 dark:text-green-400">
              +{summary.growthYoY}%
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
    </MotionCard>
  );
}
