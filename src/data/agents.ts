import type { Agent, AgentSalesStats } from "@/types";

import { agents as generatedAgents } from "./_mock";

export const agents: Agent[] = generatedAgents;

export function getAgentById(id: string): Agent | undefined {
  return agents.find((agent) => agent.id === id);
}

export function getTopAgents(limit = 5): Agent[] {
  return [...agents].sort((a, b) => a.rank - b.rank).slice(0, limit);
}

export const agentSalesStats: AgentSalesStats = {
  period: "June 2026",
  salesVolume: 4_200_000,
  rentalVolume: 3_500_000,
  closedDeals: agents.reduce((sum, agent) => sum + agent.dealsCount, 0),
  pendingDeals: 8,
  growthPercent: 12.4,
};
