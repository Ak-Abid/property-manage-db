'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
	BreadcrumbPage,
	BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { fadeVariants } from '@/lib/motion';
import { getBreadcrumbSegments } from '@/lib/navigation';

export function AppBreadcrumbs() {
	const pathname = usePathname();
	const segments = getBreadcrumbSegments(pathname);

	if (segments.length <= 1) {
		return null;
	}

	return (
		<motion.div variants={fadeVariants} initial="hidden" animate="visible">
			<Breadcrumb>
				<BreadcrumbList>
					{segments.map((segment, index) => {
						const isLast = index === segments.length - 1;

						return (
							<span key={`${segment.label}-${index}`} className="contents">
								{index > 0 && (
									<BreadcrumbItem>
										<BreadcrumbSeparator />
									</BreadcrumbItem>
								)}
								<BreadcrumbItem>
									{isLast || !segment.href ? (
										<BreadcrumbPage>{segment.label}</BreadcrumbPage>
									) : (
										<BreadcrumbLink asChild>
											<Link href={segment.href}>{segment.label}</Link>
										</BreadcrumbLink>
									)}
								</BreadcrumbItem>
							</span>
						);
					})}
				</BreadcrumbList>
			</Breadcrumb>
		</motion.div>
	);
}
