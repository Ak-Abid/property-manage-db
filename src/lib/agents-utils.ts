import type { Agent } from "@/types";
import { formatCurrency } from "@/lib/format";

export interface TeamMetric {
  id: string;
  label: string;
  value: string;
  sublabel: string;
  variant: "default" | "dark" | "accent";
}

export interface AgentVolumeShare {
  agentId: string;
  name: string;
  initials: string;
  avatarGradient: string;
  percent: number;
}

export function filterAgents(agents: Agent[], query: string): Agent[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return agents;

  return agents.filter(
    (agent) =>
      agent.name.toLowerCase().includes(normalized) ||
      agent.role.toLowerCase().includes(normalized) ||
      agent.email.toLowerCase().includes(normalized),
  );
}

export function sortAgentsByRank(agents: Agent[]): Agent[] {
  return [...agents].sort((a, b) => a.rank - b.rank);
}

export function getTeamMetrics(agents: Agent[]): TeamMetric[] {
  const totalVolume = agents.reduce((sum, agent) => sum + agent.volume, 0);
  const totalDeals = agents.reduce((sum, agent) => sum + agent.dealsCount, 0);
  const avgSatisfaction = Math.round(
    agents.reduce((sum, agent) => sum + agent.satisfactionRate, 0) /
      agents.length,
  );

  return [
    {
      id: "volume",
      label: "Team Volume",
      value: formatCurrency(totalVolume, { compact: true }),
      sublabel: "+12.4% this month",
      variant: "dark",
    },
    {
      id: "deals",
      label: "Closed Deals",
      value: String(totalDeals),
      sublabel: "June 2026",
      variant: "default",
    },
    {
      id: "satisfaction",
      label: "Avg. Satisfaction",
      value: `${avgSatisfaction}%`,
      sublabel: "Client rating",
      variant: "accent",
    },
    {
      id: "agents",
      label: "Active Agents",
      value: String(agents.length),
      sublabel: "Full team roster",
      variant: "default",
    },
  ];
}

export function getAgentVolumeShares(agents: Agent[]): AgentVolumeShare[] {
  const totalVolume = agents.reduce((sum, agent) => sum + agent.volume, 0);
  if (totalVolume === 0) return [];

  return sortAgentsByRank(agents).map((agent) => ({
    agentId: agent.id,
    name: agent.name,
    initials: agent.initials,
    avatarGradient: agent.avatarGradient,
    percent: Math.round((agent.volume / totalVolume) * 100),
  }));
}

export function getAgentTrend(rank: number): "up" | "down" | "neutral" {
  if (rank <= 2) return "up";
  if (rank === 3) return "neutral";
  return "down";
}

export function getSatisfactionBarColor(rate: number): string {
  if (rate >= 75) return "bg-brand-accent";
  if (rate >= 60) return "bg-brand-primary";
  return "bg-muted-foreground/40";
}

export function getRankLabel(rank: number): string {
  return String(rank).padStart(2, "0");
}

export function getRankMedal(rank: number): string | null {
  if (rank === 1) return "🥇";
  if (rank === 2) return "🥈";
  if (rank === 3) return "🥉";
  return null;
}
