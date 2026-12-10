'use client';

import { ExternalLink } from 'lucide-react';

import { ScaleIn } from '@/components/motion';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import type { MapCluster } from '@/types';

interface PropertyMapProps {
	clusters: MapCluster[];
}

const CLUSTER_STYLES = {
	sale: 'bg-brand-primary',
	rent: 'bg-brand-accent',
	mixed: 'bg-[#555]',
};

export function PropertyMap({ clusters }: PropertyMapProps) {
	return (
		<ScaleIn inView>
			<Card className="border-0 shadow-card">
				<CardHeader className="pb-3">
					<div className="flex items-center justify-between">
						<CardTitle className="text-md">Map View</CardTitle>
						<Button
							variant="ghost"
							size="icon-sm"
							className="rounded-pill"
							aria-label="Open map in full view"
						>
							<ExternalLink className="size-3.5" aria-hidden />
						</Button>
					</div>
				</CardHeader>
				<CardContent>
					<div
						className="relative overflow-hidden rounded-xl"
						style={{
							height: 230,
							background:
								'linear-gradient(145deg, #e2ecd8 0%, #d4e0c8 50%, #c8d8ba 100%)',
						}}
					>
						<svg
							className="absolute inset-0 size-full opacity-15"
							viewBox="0 0 300 230"
							preserveAspectRatio="none"
							aria-hidden
						>
							{[60, 120, 180, 240].map((x) => (
								<line
									key={`v-${x}`}
									x1={x}
									y1={0}
									x2={x}
									y2={230}
									stroke="#557"
									strokeWidth={0.5}
								/>
							))}
							{[57, 115, 172].map((y) => (
								<line
									key={`h-${y}`}
									x1={0}
									y1={y}
									x2={300}
									y2={y}
									stroke="#557"
									strokeWidth={0.5}
								/>
							))}
							<path
								d="M0 80 Q90 75 160 90 T300 85"
								stroke="#B8C8A8"
								strokeWidth={3}
								fill="none"
							/>
							<path
								d="M100 0 Q105 80 108 150 T112 230"
								stroke="#B8C8A8"
								strokeWidth={3}
								fill="none"
							/>
							<path
								d="M0 148 Q110 142 220 150 T300 146"
								stroke="#B8C8A8"
								strokeWidth={2.5}
								fill="none"
							/>
						</svg>

						<div className="absolute top-3 left-4 rounded-lg border border-white/50 bg-white/95 dark:text-black px-2.5 py-1 text-[10px] font-bold shadow-sm">
							$1.2M–2.4M
						</div>
						<div className="absolute bottom-10 left-6 rounded-lg border dark:text-black border-white/50 bg-white/95 px-2.5 py-1 text-[10px] font-bold shadow-sm">
							$3.8M–5M
						</div>

						{clusters.map((cluster) => (
							<div
								key={cluster.id}
								className={cn(
									'absolute dark:text-black flex cursor-pointer items-center justify-center rounded-full font-bold text-white shadow-lg transition-transform hover:scale-110',
									CLUSTER_STYLES[cluster.type],
									cluster.count > 20
										? 'size-10 text-[11px]'
										: 'size-7 text-[9px]'
								)}
								style={cluster.position}
							>
								{cluster.count}
							</div>
						))}

						<div className="absolute top-[38%] left-1/2 size-3 -translate-x-1/2 rounded-full border-2 border-white bg-blue-500 shadow-md">
							<span className="absolute inset-0 animate-ping rounded-full bg-blue-400 opacity-75" />
						</div>
					</div>

					<div className="mt-3 flex flex-wrap items-center gap-3">
						{(
							[
								['sale', 'For Sale', 'bg-brand-primary'],
								['rent', 'For Rent', 'bg-brand-accent'],
								['mixed', 'Mixed', 'bg-[#555]'],
							] as const
						).map(([type, label, colorClass]) => (
							<div key={type} className="flex items-center gap-1.5">
								<span className={cn('size-3 rounded-full', colorClass)} />
								<span className="text-[10px] text-muted-foreground">
									{label}
								</span>
							</div>
						))}
					</div>
				</CardContent>
			</Card>
		</ScaleIn>
	);
}
