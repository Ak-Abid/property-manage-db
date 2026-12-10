'use client';

import { motion } from 'framer-motion';
import {
	Bell,
	Calendar,
	Check,
	Layers,
	Mail,
	Shield,
	type LucideIcon,
} from 'lucide-react';
import Link from 'next/link';

import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { NOTIFICATION_CATEGORY_LABELS, ROUTES } from '@/lib/constants';
import { formatRelativeTime } from '@/lib/format';
import { staggerContainerVariants, staggerItemVariants } from '@/lib/motion';
import { cn } from '@/lib/utils';
import type { Notification } from '@/types';

const ACCENT_BORDER: Record<Notification['accentColor'], string> = {
	black: 'border-l-brand-primary',
	gold: 'border-l-brand-accent',
	blue: 'border-l-blue-400',
	amber: 'border-l-amber-400',
	green: 'border-l-green-500',
	purple: 'border-l-purple-400',
};

const ICON_CONFIG: Record<
	Notification['accentColor'],
	{ icon: LucideIcon; bg: string; stroke: string }
> = {
	black: { icon: Check, bg: 'bg-brand-primary', stroke: 'text-white' },
	gold: { icon: Layers, bg: 'bg-brand-accent', stroke: 'text-white' },
	blue: {
		icon: Mail,
		bg: 'bg-blue-100 dark:bg-blue-950',
		stroke: 'text-blue-600',
	},
	amber: {
		icon: Bell,
		bg: 'bg-amber-100 dark:bg-amber-950',
		stroke: 'text-amber-600',
	},
	green: {
		icon: Shield,
		bg: 'bg-green-100 dark:bg-green-950',
		stroke: 'text-green-600',
	},
	purple: {
		icon: Calendar,
		bg: 'bg-purple-100 dark:bg-purple-950',
		stroke: 'text-purple-600',
	},
};

interface NotificationsPanelProps {
	notifications: Notification[];
	unreadCount: number;
}

export function NotificationsPanel({
	notifications,
	unreadCount,
}: NotificationsPanelProps) {
	const preview = notifications.slice(0, 5);

	return (
		<Card className="h-full border-0 shadow-card">
			<CardHeader className="pb-3">
				<div className="flex items-center justify-between">
					<CardTitle className="text-md">Notifications</CardTitle>
					<div className="flex items-center gap-2">
						{unreadCount > 0 && (
							<Badge className="rounded-pill bg-brand-primary px-2 py-0.5 text-[10px] text-white dark:text-black">
								{unreadCount} New
							</Badge>
						)}
						<Link
							href={ROUTES.notifications}
							className="text-xs text-muted-foreground transition-colors hover:text-foreground"
						>
							View all
						</Link>
					</div>
				</div>
			</CardHeader>
			<CardContent>
				<motion.div
					variants={staggerContainerVariants}
					initial="hidden"
					animate="visible"
					className="space-y-2.5"
				>
					{preview.map((notification, index) => {
						const config = ICON_CONFIG[notification.accentColor];
						const Icon = config.icon;
						const isHighlighted = !notification.read && index < 2;

						return (
							<motion.div
								key={notification.id}
								variants={staggerItemVariants}
								className={cn(
									'flex gap-3 rounded-xl p-2.5 transition-colors',
									isHighlighted
										? cn(
												'bg-brand-tag border-l-2',
												ACCENT_BORDER[notification.accentColor]
										  )
										: 'cursor-pointer hover:bg-brand-tag'
								)}
							>
								<div
									className={cn(
										'flex size-8 shrink-0 items-center justify-center rounded-full',
										config.bg
									)}
								>
									<Icon className={cn('size-3', config.stroke)} />
								</div>
								<div className="min-w-0">
									<p className="text-xs font-semibold">{notification.title}</p>
									<p className="text-[10px] text-muted-foreground">
										{NOTIFICATION_CATEGORY_LABELS[notification.category]} ·{' '}
										{formatRelativeTime(notification.createdAt)}
									</p>
								</div>
							</motion.div>
						);
					})}
				</motion.div>
			</CardContent>
		</Card>
	);
}
