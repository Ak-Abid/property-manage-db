"use client";

import { motion } from "framer-motion";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { ListingPerformance } from "@/types";
import { barGrowVariants, staggerContainerVariants } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface PropertyStatisticsProps {
  performance: ListingPerformance;
}

export function PropertyStatistics({ performance }: PropertyStatisticsProps) {
  return (
    <motion.div variants={staggerContainerVariants} initial="hidden" animate="visible">
      <Card className="border-0 shadow-card ring-foreground/10">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-3">
            <div>
              <CardTitle className="text-md">Listing Performance</CardTitle>
              <CardDescription>Views & inquiries over 30 days</CardDescription>
            </div>
            <Badge className="rounded-pill bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-400">
              +{performance.viewsChangePercent}% views
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex h-[60px] items-end gap-1">
            {performance.dailyViews.map((value, index) => (
              <motion.div
                key={index}
                variants={barGrowVariants}
                custom={index}
                className={cn(
                  "flex-1 rounded-t-sm",
                  index === performance.dailyViews.length - 1
                    ? "bg-brand-accent"
                    : "bg-brand-primary",
                )}
                style={{
                  height: `${value}%`,
                  opacity: 0.2 + value / 125,
                }}
              />
            ))}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-4 border-t border-brand-border-subtle pt-4 sm:grid-cols-4">
            <Metric label="Total views" value={performance.totalViews.toLocaleString()} />
            <Metric label="Inquiries" value={String(performance.inquiries)} />
            <Metric label="Saves" value={String(performance.saves)} />
            <Metric label="Days listed" value={String(performance.daysListed)} />
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="font-bold">{value}</p>
    </div>
  );
}
