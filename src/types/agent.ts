export interface Agent {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  initials: string;
  avatarGradient: string;
  dealsCount: number;
  volume: number;
  satisfactionRate: number;
  rank: number;
  experienceYears: number;
  bio?: string;
}

export interface AgentLeaderboardEntry extends Agent {
  trend?: "up" | "down" | "neutral";
}

export interface AgentSalesStats {
  period: string;
  salesVolume: number;
  rentalVolume: number;
  closedDeals: number;
  pendingDeals: number;
  growthPercent: number;
}
