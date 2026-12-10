'use client';

import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { Badge } from '@/components/ui/badge';
import {
	Tooltip,
	TooltipContent,
	TooltipTrigger,
} from '@/components/ui/tooltip';
import { transition } from '@/lib/motion';
import { isNavItemActive } from '@/lib/navigation';
import { cn } from '@/lib/utils';

interface NavLinkProps {
	href: string;
	label: string;
	icon: LucideIcon;
	collapsed?: boolean;
	badge?: number;
	onNavigate?: () => void;
}

export function NavLink({
	href,
	label,
	icon: Icon,
	collapsed = false,
	badge,
	onNavigate,
}: NavLinkProps) {
	const pathname = usePathname();
	const active = isNavItemActive(pathname, href);

	const linkContent = (
		<Link
			href={href}
			onClick={onNavigate}
			aria-current={active ? 'page' : undefined}
			className={cn(
				'group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
				collapsed && 'justify-center px-2',
				active
					? 'text-white'
					: 'text-brand-muted hover:bg-brand-tag hover:text-brand-primary'
			)}
		>
			{active && (
				<motion.span
					layoutId="sidebar-active-pill"
					className="absolute inset-0 rounded-xl bg-brand-primary dark:bg-black"
					transition={transition.smooth}
				/>
			)}
			<Icon
				className={cn(
					'relative z-10 size-[18px] shrink-0',
					active
						? 'text-white'
						: 'text-brand-muted group-hover:text-brand-primary'
				)}
			/>
			{!collapsed && (
				<>
					<span className="relative z-10 flex-1 truncate">{label}</span>
					{badge !== undefined && badge > 0 && (
						<Badge
							variant="secondary"
							className={cn(
								'relative z-10 h-5 min-w-5 justify-center rounded-pill px-1.5 text-[10px]',
								active && 'bg-white/20 text-white'
							)}
						>
							{badge}
						</Badge>
					)}
				</>
			)}
		</Link>
	);

	if (collapsed) {
		return (
			<Tooltip>
				<TooltipTrigger asChild>{linkContent}</TooltipTrigger>
				<TooltipContent side="right" sideOffset={8}>
					{label}
					{badge !== undefined && badge > 0 ? ` (${badge})` : ''}
				</TooltipContent>
			</Tooltip>
		);
	}

	return linkContent;
}
