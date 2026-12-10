"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import type { Agent } from "@/types";
import { formatCurrency } from "@/lib/format";
import { staggerContainerVariants, staggerItemVariants } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface TopAgentsProps {
  agents: Agent[];
}

export function TopAgents({ agents }: TopAgentsProps) {
  const [topAgent, ...restAgents] = agents;

  return (
    <Card className="h-full border-0 shadow-card">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-md">Top Agents</CardTitle>
          <Button variant="outline" size="sm" className="h-7 rounded-pill text-xs">
            June
            <ChevronDown className="size-2.5" />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {topAgent && (
          <div className="mb-3 flex items-center gap-3 rounded-xl bg-brand-primary p-3">
            <span className="text-xs font-bold text-brand-accent">🥇 #1</span>
            <Avatar className="size-9">
              <AvatarFallback
                className={cn(
                  "bg-gradient-to-br text-xs font-bold text-white",
                  topAgent.avatarGradient,
                )}
              >
                {topAgent.initials}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-white">
                {topAgent.name}
              </p>
              <p className="text-[10px] text-white/50">
                {topAgent.dealsCount} deals ·{" "}
                {formatCurrency(topAgent.volume, { compact: true })}
              </p>
            </div>
            <div className="text-right">
              <span className="text-sm font-bold text-brand-accent">
                {topAgent.satisfactionRate}%
              </span>
              <div className="mt-1 h-1.5 w-16 rounded-pill bg-white/20">
                <div
                  className="h-full rounded-pill bg-brand-accent"
                  style={{ width: `${topAgent.satisfactionRate}%` }}
                />
              </div>
            </div>
          </div>
        )}

        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-1"
        >
          {restAgents.map((agent) => (
            <motion.div
              key={agent.id}
              variants={staggerItemVariants}
              className="flex cursor-pointer items-center gap-3 rounded-xl p-2 transition-colors hover:bg-brand-tag"
            >
              <span className="w-4 text-xs font-bold text-muted-foreground">
                {String(agent.rank).padStart(2, "0")}
              </span>
              <Avatar className="size-9">
                <AvatarFallback
                  className={cn(
                    "bg-gradient-to-br text-xs font-bold text-white",
                    agent.avatarGradient,
                  )}
                >
                  {agent.initials}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">{agent.name}</p>
                <p className="text-xs text-muted-foreground">
                  {agent.dealsCount} deals ·{" "}
                  {formatCurrency(agent.volume, { compact: true })}
                </p>
              </div>
              <div className="text-right">
                <span className="text-xs font-bold">{agent.satisfactionRate}%</span>
                <div className="mt-1 h-1.5 w-16 rounded-pill bg-brand-tag">
                  <div
                    className={cn(
                      "h-full rounded-pill",
                      agent.satisfactionRate >= 75
                        ? "bg-brand-accent"
                        : "bg-brand-primary",
                    )}
                    style={{ width: `${agent.satisfactionRate}%` }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </CardContent>
    </Card>
  );
}
