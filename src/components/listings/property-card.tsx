'use client';

import { Bath, BedDouble, Heart, Maximize2, Star } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

import { StatusBadge } from '@/components/dashboard/status-badge';
import { Button } from '@/components/ui/button';
import {
	Card,
	CardContent,
	CardFooter,
	CardHeader,
} from '@/components/ui/card';
import { ROUTES } from '@/lib/constants';
import { formatAddress } from '@/lib/format';
import { formatPropertyPrice } from '@/lib/listings-utils';
import { cn } from '@/lib/utils';
import type { Property } from '@/types';

interface PropertyCardProps {
	property: Property;
}

export function PropertyCard({ property }: PropertyCardProps) {
	const [saved, setSaved] = useState(false);
	const { amount, suffix } = formatPropertyPrice(property);

	return (
		<div className="surface-card-hover">
			<Card className="group overflow-hidden border-0 p-0 shadow-card ring-foreground/10">
				<Link href={ROUTES.listingDetail(property.id)} className="block">
					<CardHeader className="relative h-[180px] p-0">
						<Image
							src={property.thumbnail}
							alt={property.title}
							fill
							className="object-cover transition-transform duration-500 group-hover:scale-105"
							sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
						/>
						<div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/40 to-transparent" />
						<span
							className={cn(
								'absolute top-3 left-3 rounded-pill px-2.5 py-1 text-[10px] font-medium dark:text-black',
								property.listingType === 'sale'
									? 'bg-brand-primary/90 text-white'
									: 'bg-white/95 text-brand-primary'
							)}
						>
							• For {property.listingType === 'sale' ? 'Sale' : 'Rent'}
						</span>
						<Button
							type="button"
							variant="ghost"
							size="icon-sm"
							className="absolute top-3 right-3 size-7 rounded-full bg-white/95 hover:bg-white"
							onClick={(event) => {
								event.preventDefault();
								setSaved((prev) => !prev);
							}}
							aria-label={saved ? 'Remove from favorites' : 'Save property'}
						>
							<Heart
								className={cn(
									'size-3.5',
									saved ? 'fill-red-500 text-red-500' : 'text-muted-foreground'
								)}
							/>
						</Button>
					</CardHeader>

					<CardContent className="space-y-3 pt-4 pb-3">
						<div className="flex items-center justify-between gap-2">
							<div className="flex items-center gap-1">
								<Star className="size-3.5 fill-yellow-400 text-yellow-400" />
								<span className="text-xs text-muted-foreground">
									{property.rating} ({property.reviewCount})
								</span>
							</div>
							<div className="text-right">
								<span className="text-sm font-bold">{amount}</span>
								{suffix && (
									<span className="text-xs font-normal text-muted-foreground">
										{suffix}
									</span>
								)}
							</div>
						</div>

						<div>
							<h3 className="font-semibold leading-snug">{property.title}</h3>
							<p className="mt-1 text-xs text-muted-foreground">
								{formatAddress(property.address)}
							</p>
						</div>

						<StatusBadge status={property.status} />
					</CardContent>

					<CardFooter className="flex flex-wrap gap-2 border-t bg-muted/30 pb-4">
						<SpecTag
							icon={Maximize2}
							label={`${property.sqft.toLocaleString()} sq.ft`}
						/>
						<SpecTag icon={BedDouble} label={`${property.beds} Beds`} />
						<SpecTag icon={Bath} label={`${property.baths} Bath`} />
					</CardFooter>
				</Link>
			</Card>
		</div>
	);
}

function SpecTag({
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
