"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { AgentVolumeShare } from "@/lib/agents-utils";
import { formatCurrency } from "@/lib/format";
import { staggerContainerVariants } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface AgentSalesStatisticsProps {
  salesVolume: number;
  rentalVolume: number;
  closedDeals: number;
  pendingDeals: number;
  growthPercent: number;
  period: string;
  volumeShares: AgentVolumeShare[];
}

export function AgentSalesStatistics({
  salesVolume,
  rentalVolume,
  closedDeals,
  pendingDeals,
  growthPercent,
  period,
  volumeShares,
}: AgentSalesStatisticsProps) {
  const totalVolume = salesVolume + rentalVolume;
  const salesPercent = Math.round((salesVolume / totalVolume) * 100);
  const rentalPercent = 100 - salesPercent;

  return (
    <Card className="border-0 shadow-card ring-foreground/10">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <CardTitle className="text-md">Sales Statistics</CardTitle>
            <CardDescription>{period} performance</CardDescription>
          </div>
          <Button variant="outline" size="sm" className="h-7 rounded-pill text-xs">
            {period.split(" ")[0]}
            <ChevronDown className="size-2.5" />
          </Button>
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-metric">
            {formatCurrency(totalVolume, { compact: true })}
          </span>
          <Badge className="rounded-pill bg-green-50 text-[10px] text-green-600 dark:bg-green-950 dark:text-green-400">
            ↑ {growthPercent}%
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-5">
        <div>
          <div className="mb-2 flex items-center justify-between text-[10px]">
            <span className="font-medium text-muted-foreground">Sales vs Rentals</span>
            <span className="text-muted-foreground">
              {salesPercent}% / {rentalPercent}%
            </span>
          </div>
          <div className="flex h-2 overflow-hidden rounded-pill bg-brand-tag">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${salesPercent}%` }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="bg-brand-primary"
            />
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${rentalPercent}%` }}
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
              className="bg-brand-accent"
            />
          </div>
          <div className="mt-2 flex justify-between text-[10px] text-muted-foreground">
            <span>Sales {formatCurrency(salesVolume, { compact: true })}</span>
            <span>Rentals {formatCurrency(rentalVolume, { compact: true })}</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <StatPill label="Closed deals" value={String(closedDeals)} />
          <StatPill label="Pending" value={String(pendingDeals)} accent />
        </div>

        <div>
          <p className="mb-3 text-[10px] font-medium text-muted-foreground">
            Volume by agent
          </p>
          <motion.div
            variants={staggerContainerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-2.5"
          >
            {volumeShares.map((share) => (
              <div key={share.agentId} className="flex items-center gap-2">
                <Avatar className="size-6">
                  <AvatarFallback
                    className={cn(
                      "bg-gradient-to-br text-[8px] font-bold text-white",
                      share.avatarGradient,
                    )}
                  >
                    {share.initials}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <span className="truncate text-[10px] font-medium">
                      {share.name}
                    </span>
                    <span className="text-[10px] font-bold text-brand-accent">
                      {share.percent}%
                    </span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-pill bg-brand-tag">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${share.percent}%` }}
                      transition={{
                        duration: 0.5,
                        ease: "easeOut",
                        delay: share.percent * 0.005,
                      }}
                      className="h-full rounded-pill bg-brand-primary"
                    />
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </CardContent>
    </Card>
  );
}

function StatPill({
  label,
  value,
  accent = false,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-xl px-3 py-2.5 text-center",
        accent ? "bg-brand-accent/10" : "bg-brand-bg dark:bg-brand-tag/40",
      )}
    >
      <p className="text-lg font-bold">{value}</p>
      <p className="text-[9px] text-muted-foreground">{label}</p>
    </div>
  );
}
