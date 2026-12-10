import type { Metadata } from "next";

import { AgentsView } from "@/components/agents/agents-view";
import { agentSalesStats, agents } from "@/data";

export const metadata: Metadata = {
  title: "Agents",
  description: "Team performance and agent management",
};

export default function AgentsPage() {
  return <AgentsView agents={agents} salesStats={agentSalesStats} />;
}
