'use client';

import { Plus, Users } from 'lucide-react';
import { useDeferredValue, useMemo, useState } from 'react';

import { AgentCardsGrid } from '@/components/agents/agent-cards-grid';
import { AgentLeaderboard } from '@/components/agents/agent-leaderboard';
import { AgentPerformanceMetrics } from '@/components/agents/agent-performance-metrics';
import { AgentSalesStatistics } from '@/components/agents/agent-sales-statistics';
import { AgentSearch } from '@/components/agents/agent-search';
import { StaggerChildren, StaggerItem } from '@/components/motion';
import { PageHeader } from '@/components/shared/page-header';
import { Button } from '@/components/ui/button';
import {
	filterAgents,
	getAgentVolumeShares,
	getTeamMetrics,
	sortAgentsByRank,
} from '@/lib/agents-utils';
import type { Agent, AgentSalesStats } from '@/types';

interface AgentsViewProps {
	agents: Agent[];
	salesStats: AgentSalesStats;
}

export function AgentsView({ agents, salesStats }: AgentsViewProps) {
	const [search, setSearch] = useState('');
	const deferredSearch = useDeferredValue(search);

	const rankedAgents = useMemo(() => sortAgentsByRank(agents), [agents]);
	const filteredAgents = useMemo(
		() => filterAgents(rankedAgents, deferredSearch),
		[rankedAgents, deferredSearch]
	);
	const teamMetrics = useMemo(() => getTeamMetrics(agents), [agents]);
	const volumeShares = useMemo(() => getAgentVolumeShares(agents), [agents]);

	const description = deferredSearch
		? `${filteredAgents.length} ${
				filteredAgents.length === 1 ? 'agent' : 'agents'
		  } found`
		: `${filteredAgents.length} ${
				filteredAgents.length === 1 ? 'agent' : 'agents'
		  } · Performance overview`;

	return (
		<StaggerChildren className="space-y-5">
			<StaggerItem>
				<PageHeader
					title="Our Team"
					description={description}
					icon={
						<div className="hidden size-11 shrink-0 items-center justify-center rounded-2xl bg-brand-primary text-white sm:flex">
							<Users className="size-5 dark:text-black" aria-hidden />
						</div>
					}
					actions={
						<>
							<AgentSearch value={search} onChange={setSearch} />
							<Button className="rounded-pill whitespace-nowrap">
								<Plus className="size-4" />
								Add Agent
							</Button>
						</>
					}
				/>
			</StaggerItem>

			<StaggerItem>
				<AgentPerformanceMetrics metrics={teamMetrics} />
			</StaggerItem>

			<StaggerItem>
				<div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
					<div className="xl:col-span-2">
						<AgentCardsGrid agents={filteredAgents} />
					</div>

					<div className="space-y-4">
						<AgentLeaderboard agents={rankedAgents} />
						<AgentSalesStatistics
							salesVolume={salesStats.salesVolume}
							rentalVolume={salesStats.rentalVolume}
							closedDeals={salesStats.closedDeals}
							pendingDeals={salesStats.pendingDeals}
							growthPercent={salesStats.growthPercent}
							period={salesStats.period}
							volumeShares={volumeShares}
						/>
					</div>
				</div>
			</StaggerItem>
		</StaggerChildren>
	);
}
