'use client';

import { motion } from 'framer-motion';
import { Bath, BedDouble, Heart, Maximize2, Star } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

import { StatusBadge } from '@/components/dashboard/status-badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ROUTES } from '@/lib/constants';
import { formatAddress } from '@/lib/format';
import { formatPropertyPrice } from '@/lib/listings-utils';
import { cn } from '@/lib/utils';
import type { Property } from '@/types';

interface PropertyListItemProps {
	property: Property;
}

export function PropertyListItem({ property }: PropertyListItemProps) {
	const [saved, setSaved] = useState(false);
	const { amount, suffix } = formatPropertyPrice(property);

	return (
		<motion.div
			layout
			initial={{ opacity: 0, y: 8 }}
			animate={{ opacity: 1, y: 0 }}
		>
			<Card className="overflow-hidden border-0 shadow-card ring-foreground/10 transition-shadow hover:shadow-card-hover">
				<CardContent className="flex flex-col gap-4 p-0 sm:flex-row">
					<Link
						href={ROUTES.listingDetail(property.id)}
						className="relative h-44 shrink-0 sm:h-auto sm:w-56"
					>
						<Image
							src={property.thumbnail}
							alt={property.title}
							fill
							className="object-cover"
							sizes="224px"
						/>
						<span
							className={cn(
								'absolute top-3 left-3 rounded-pill px-2.5 py-1 text-[10px] font-medium dark:text-black',
								property.listingType === 'sale'
									? 'bg-brand-primary/90 text-white '
									: 'bg-white/95 text-brand-primary'
							)}
						>
							• For {property.listingType === 'sale' ? 'Sale' : 'Rent'}
						</span>
					</Link>

					<div className="flex min-w-0 flex-1 flex-col justify-between gap-4 p-4 sm:py-4 sm:pr-4 sm:pl-0">
						<div className="flex items-start justify-between gap-3">
							<div className="min-w-0">
								<Link href={ROUTES.listingDetail(property.id)}>
									<h3 className="font-semibold hover:text-brand-accent">
										{property.title}
									</h3>
								</Link>
								<p className="mt-1 text-xs text-muted-foreground">
									{formatAddress(property.address)}
								</p>
								<div className="mt-2 flex items-center gap-1">
									<Star className="size-3.5 fill-yellow-400 text-yellow-400" />
									<span className="text-xs text-muted-foreground">
										{property.rating} ({property.reviewCount} reviews)
									</span>
								</div>
							</div>

							<div className="flex shrink-0 items-start gap-2">
								<Button
									type="button"
									variant="ghost"
									size="icon-sm"
									className="rounded-pill"
									onClick={() => setSaved((prev) => !prev)}
									aria-label={saved ? 'Remove from favorites' : 'Save property'}
								>
									<Heart
										className={cn(
											'size-4',
											saved
												? 'fill-red-500 text-red-500'
												: 'text-muted-foreground'
										)}
									/>
								</Button>
								<div className="text-right">
									<p className="text-sm font-bold">{amount}</p>
									{suffix && (
										<p className="text-xs text-muted-foreground">{suffix}</p>
									)}
								</div>
							</div>
						</div>

						<div className="flex flex-wrap items-center justify-between gap-3">
							<div className="flex flex-wrap gap-2">
								<SpecPill
									icon={Maximize2}
									label={`${property.sqft.toLocaleString()} sq.ft`}
								/>
								<SpecPill icon={BedDouble} label={`${property.beds} Beds`} />
								<SpecPill icon={Bath} label={`${property.baths} Bath`} />
							</div>
							<StatusBadge status={property.status} />
						</div>
					</div>
				</CardContent>
			</Card>
		</motion.div>
	);
}

function SpecPill({
	icon: Icon,
	label,
}: {
	icon: React.ComponentType<{ className?: string }>;
	label: string;
}) {
	return (
		<span className="inline-flex items-center gap-1 rounded-lg bg-brand-tag px-2 py-1 text-[10px] text-muted-foreground">
			<Icon className="size-3" />
			{label}
		</span>
	);
}
