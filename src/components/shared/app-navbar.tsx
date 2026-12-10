'use client';

import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, PanelLeft } from 'lucide-react';

import { AppBreadcrumbs } from '@/components/shared/app-breadcrumbs';
import { AppLogo } from '@/components/shared/app-logo';
import { NotificationButton } from '@/components/shared/notification-button';
import type { ShellUnreadCounts } from '@/components/shared/shell-types';
import { useSidebar } from '@/components/shared/sidebar-provider';
import { ThemeToggle } from '@/components/shared/theme-toggle';
import { UserMenu } from '@/components/shared/user-menu';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { fadeVariants } from '@/lib/motion';
import { cn } from '@/lib/utils';

interface AppNavbarProps {
	unreadCounts: ShellUnreadCounts;
	className?: string;
}

export function AppNavbar({ unreadCounts, className }: AppNavbarProps) {
	const { toggleMobile, toggleCollapsed, collapsed } = useSidebar();

	return (
		<motion.header
			variants={fadeVariants}
			initial="hidden"
			animate="visible"
			className={cn(
				'sticky top-0 z-30 flex shrink-0 flex-col border-b border-brand-border-subtle bg-brand-bg/80 backdrop-blur-md',
				className
			)}
		>
			<div className="flex h-14 items-center justify-between gap-3 px-4 lg:px-5">
				<div className="flex min-w-0 items-center gap-2">
					<Button
						variant="ghost"
						size="icon-sm"
						className="rounded-pill lg:hidden"
						onClick={toggleMobile}
						aria-label="Open menu"
					>
						<PanelLeft className="size-4" aria-hidden />
					</Button>

					<div className="lg:hidden">
						<AppLogo collapsed />
					</div>

					<Button
						variant="ghost"
						size="icon-sm"
						className="hidden rounded-pill lg:inline-flex"
						onClick={toggleCollapsed}
						aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
					>
						{collapsed ? (
							<ChevronRight className="size-4" aria-hidden />
						) : (
							<ChevronLeft className="size-4" aria-hidden />
						)}
					</Button>
				</div>

				<div className="flex items-center gap-1.5">
					<NotificationButton unreadCount={unreadCounts.notifications} />
					<ThemeToggle />
					<Separator
						orientation="vertical"
						className="mx-1 hidden h-6 sm:block"
					/>
					<UserMenu />
				</div>
			</div>

			<div className="hidden border-t border-brand-border-subtle px-5 py-2 lg:block pb-4  ">
				<AppBreadcrumbs />
			</div>
		</motion.header>
	);
}
