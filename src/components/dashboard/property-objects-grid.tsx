'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Star } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ROUTES } from '@/lib/constants';
import { formatCurrency } from '@/lib/format';
import {
	cardHoverVariants,
	staggerContainerVariants,
	staggerItemVariants,
} from '@/lib/motion';
import { cn } from '@/lib/utils';
import type { Property } from '@/types';

interface PropertyObjectsGridProps {
	properties: Property[];
}

export function PropertyObjectsGrid({ properties }: PropertyObjectsGridProps) {
	return (
		<Card className="border-0 shadow-card">
			<CardHeader className="pb-3">
				<div className="flex items-center justify-between">
					<CardTitle className="text-md">Property Objects</CardTitle>
					<Button
						variant="ghost"
						size="icon-sm"
						className="rounded-pill"
						asChild
					>
						<Link href={ROUTES.listings} aria-label="View all listings">
							<ExternalLink className="size-3.5" />
						</Link>
					</Button>
				</div>
			</CardHeader>
			<CardContent>
				<motion.div
					variants={staggerContainerVariants}
					initial="hidden"
					animate="visible"
					className="grid grid-cols-2 gap-2 sm:grid-cols-3"
				>
					{properties.map((property) => (
						<PropertyObjectCard key={property.id} property={property} />
					))}
				</motion.div>
			</CardContent>
		</Card>
	);
}

function PropertyObjectCard({ property }: { property: Property }) {
	const price =
		property.listingType === 'rent'
			? formatCurrency(property.pricePerMonth ?? property.price)
			: property.price >= 1_000_000
			? formatCurrency(property.price, { compact: true })
			: formatCurrency(property.price);

	return (
		<motion.div variants={staggerItemVariants}>
			<motion.div
				variants={cardHoverVariants}
				initial="rest"
				whileHover="hover"
			>
				<Link
					href={ROUTES.listingDetail(property.id)}
					className="block overflow-hidden rounded-xl bg-brand-tag"
				>
					<div className="relative h-20">
						<Image
							src={property.thumbnail}
							alt={property.title}
							fill
							className="object-cover"
							sizes="150px"
						/>
						<span
							className={cn(
								'absolute bottom-1.5 left-1.5 rounded-pill px-1.5 py-0.5 text-[7px] font-medium',
								property.listingType === 'sale'
									? 'bg-brand-primary/80 text-white dark:text-black'
									: 'bg-white/90 text-brand-primary dark:text-black'
							)}
						>
							• For {property.listingType === 'sale' ? 'Sale' : 'Rent'}
						</span>
					</div>
					<div className="p-1.5">
						<div className="mb-0.5 flex items-center gap-1">
							<Star className="size-2.5 fill-yellow-400 text-yellow-400" />
							<span className="text-[8px] text-muted-foreground">
								{property.rating}
							</span>
							<span className="ml-auto text-[9px] font-bold">{price}</span>
						</div>
						<p className="text-[8px] font-semibold leading-tight">
							{property.title}
						</p>
						<p className="text-[7px] text-muted-foreground">
							{property.address.city}, {property.address.state}
						</p>
					</div>
				</Link>
			</motion.div>
		</motion.div>
	);
}
