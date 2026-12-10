'use client';

import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

import { AppLogo } from '@/components/shared/app-logo';
import { NavLink } from '@/components/shared/nav-link';
import type { ShellUnreadCounts } from '@/components/shared/shell-types';
import { useSidebar } from '@/components/shared/sidebar-provider';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import {
	MAIN_NAV_ITEMS,
	SECONDARY_NAV_ITEMS,
	SIDEBAR_WIDTH,
} from '@/lib/constants';
import { transition } from '@/lib/motion';
import { NAV_ICONS } from '@/lib/navigation';
import { cn } from '@/lib/utils';

interface AppSidebarProps {
	unreadCounts: ShellUnreadCounts;
}

export function AppSidebar({ unreadCounts }: AppSidebarProps) {
	const { collapsed, toggleCollapsed } = useSidebar();

	return (
		<motion.aside
			initial={false}
			animate={{
				width: collapsed ? SIDEBAR_WIDTH.collapsed : SIDEBAR_WIDTH.expanded,
			}}
			transition={transition.smooth}
			className={cn(
				'relative hidden shrink-0 flex-col border-r border-brand-border-subtle bg-brand-bg lg:flex'
			)}
		>
			<div
				className={cn(
					'flex h-14 items-center border-b border-brand-border-subtle px-4',
					collapsed ? 'justify-center px-2' : 'justify-between'
				)}
			>
				<AppLogo collapsed={collapsed} />
				{/* {!collapsed && (
          <Button
            variant="ghost"
            size="icon-sm"
            className="rounded-pill"
            onClick={toggleCollapsed}
            aria-label="Collapse sidebar"
          >
            <ChevronLeft className="size-4" aria-hidden />
          </Button>
        )} */}
			</div>

			<ScrollArea className="flex-1 px-3 py-4">
				<nav className="space-y-1" aria-label="Main navigation">
					{MAIN_NAV_ITEMS.map((item) => (
						<NavLink
							key={item.href}
							href={item.href}
							label={item.label}
							icon={NAV_ICONS[item.icon]}
							collapsed={collapsed}
							badge={
								item.href === '/messages' ? unreadCounts.messages : undefined
							}
						/>
					))}
				</nav>

				<Separator className="my-4" />

				<nav className="space-y-1" aria-label="Secondary navigation">
					{SECONDARY_NAV_ITEMS.map((item) => (
						<NavLink
							key={item.href}
							href={item.href}
							label={item.label}
							icon={NAV_ICONS[item.icon]}
							collapsed={collapsed}
							badge={
								item.href === '/notifications'
									? unreadCounts.notifications
									: undefined
							}
						/>
					))}
				</nav>
			</ScrollArea>

			{collapsed && (
				<div className="border-t border-brand-border-subtle p-2">
					<Button
						variant="ghost"
						size="icon-sm"
						className="mx-auto flex rounded-pill"
						onClick={toggleCollapsed}
						aria-label="Expand sidebar"
					>
						<ChevronRight className="size-4" aria-hidden />
					</Button>
				</div>
			)}
		</motion.aside>
	);
}
