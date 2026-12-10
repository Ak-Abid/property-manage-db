'use client';

import { PageTransition } from '@/components/motion';
import { AppBreadcrumbs } from '@/components/shared/app-breadcrumbs';
import { AppNavbar } from '@/components/shared/app-navbar';
import { AppSidebar } from '@/components/shared/app-sidebar';
import { MobileSidebar } from '@/components/shared/mobile-sidebar';
import type { ShellUnreadCounts } from '@/components/shared/shell-types';
import { SidebarProvider } from '@/components/shared/sidebar-provider';

interface AppShellProps {
	children: React.ReactNode;
	unreadCounts: ShellUnreadCounts;
}

export function AppShell({ children, unreadCounts }: AppShellProps) {
	return (
		<SidebarProvider>
			<div className="min-h-screen bg-background p-3 md:p-5">
				<div className="mx-auto flex h-[calc(100dvh-1.5rem)] max-w-[1920px] overflow-hidden rounded-shell bg-brand-bg shadow-shell md:h-[calc(100dvh-2.5rem)]">
					<AppSidebar unreadCounts={unreadCounts} />
					<MobileSidebar unreadCounts={unreadCounts} />

					<div className="flex min-h-0 min-w-0 flex-1 flex-col">
						<AppNavbar unreadCounts={unreadCounts} />

						<main className="min-h-0 flex-1 overflow-y-auto no-scrollbar mt-3">
							<div className="px-4 pb-8 pt-4 lg:hidden">
								<AppBreadcrumbs />
							</div>

							<PageTransition className="px-4 pb-8 lg:px-5">
								{children}
							</PageTransition>
						</main>
					</div>
				</div>
			</div>
		</SidebarProvider>
	);
}
