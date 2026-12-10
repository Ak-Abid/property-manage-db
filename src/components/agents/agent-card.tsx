"use client";

import { Mail, Phone, TrendingUp } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import type { Agent } from "@/types";
import {
  getRankLabel,
  getRankMedal,
  getSatisfactionBarColor,
} from "@/lib/agents-utils";
import { formatCurrency } from "@/lib/format";
import { cn } from "@/lib/utils";

interface AgentCardProps {
  agent: Agent;
}

export function AgentCard({ agent }: AgentCardProps) {
  const medal = getRankMedal(agent.rank);
  const isTopPerformer = agent.rank === 1;

  return (
    <div className="surface-card-hover">
      <Card
        className={cn(
          "overflow-hidden border-0 shadow-card ring-foreground/10",
          isTopPerformer && "ring-1 ring-brand-accent/30",
        )}
      >
        <div
          className={cn(
            "h-1.5 w-full",
            isTopPerformer
              ? "bg-gradient-to-r from-brand-accent via-brand-primary to-brand-accent"
              : "bg-brand-tag",
          )}
        />

        <CardContent className="p-5">
          <div className="mb-4 flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Avatar className="size-14 ring-2 ring-brand-border/60 ring-offset-2 ring-offset-card">
                  <AvatarFallback
                    className={cn(
                      "bg-gradient-to-br text-base font-bold text-white",
                      agent.avatarGradient,
                    )}
                  >
                    {agent.initials}
                  </AvatarFallback>
                </Avatar>
                {isTopPerformer && (
                  <span className="absolute -top-1 -right-1 flex size-5 items-center justify-center rounded-full bg-brand-accent text-[10px]">
                    ★
                  </span>
                )}
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="truncate text-base font-semibold">{agent.name}</h3>
                  {medal && (
                    <span className="text-sm" aria-hidden>
                      {medal}
                    </span>
                  )}
                </div>
                <p className="text-xs text-muted-foreground">{agent.role}</p>
              </div>
            </div>

            <Badge
              variant="secondary"
              className="rounded-pill bg-brand-tag px-2.5 py-0.5 text-[10px] font-bold text-foreground"
            >
              #{getRankLabel(agent.rank)}
            </Badge>
          </div>

          {agent.bio && (
            <p className="mb-4 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
              {agent.bio}
            </p>
          )}

          <div className="mb-4 grid grid-cols-3 gap-2 rounded-xl bg-brand-bg/80 p-3 dark:bg-brand-tag/40">
            <Metric label="Deals" value={String(agent.dealsCount)} />
            <Metric
              label="Volume"
              value={formatCurrency(agent.volume, { compact: true })}
            />
            <Metric
              label="Experience"
              value={`${agent.experienceYears}y`}
            />
          </div>

          <div className="mb-4">
            <div className="mb-1.5 flex items-center justify-between">
              <span className="text-[10px] font-medium text-muted-foreground">
                Client satisfaction
              </span>
              <span className="text-xs font-bold text-brand-accent">
                {agent.satisfactionRate}%
              </span>
            </div>
            <div
              className="h-1.5 rounded-pill bg-brand-tag"
              role="progressbar"
              aria-valuenow={agent.satisfactionRate}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Client satisfaction"
            >
              <div
                className={cn(
                  "h-full rounded-pill transition-all",
                  getSatisfactionBarColor(agent.satisfactionRate),
                )}
                style={{ width: `${agent.satisfactionRate}%` }}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 border-t border-brand-border-subtle pt-4 text-[10px] text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Mail className="size-3" />
              <span className="truncate">{agent.email}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Phone className="size-3" />
              {agent.phone}
            </span>
            {isTopPerformer && (
              <span className="ml-auto inline-flex items-center gap-1 font-medium text-green-600">
                <TrendingUp className="size-3" />
                Top performer
              </span>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="text-center">
      <p className="text-sm font-bold">{value}</p>
      <p className="text-[9px] text-muted-foreground">{label}</p>
    </div>
  );
}
