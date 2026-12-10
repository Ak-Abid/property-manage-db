'use client';

import { cn } from '@/lib/utils';

export type FilterPillSize = 'sm' | 'md';

interface FilterPillOption<T extends string> {
	value: T;
	label: string;
}

interface FilterPillGroupProps<T extends string> {
	options: readonly FilterPillOption<T>[];
	value: T;
	onChange: (value: T) => void;
	size?: FilterPillSize;
	className?: string;
	'aria-label'?: string;
}

const SIZE_CLASSES: Record<FilterPillSize, string> = {
	sm: 'px-3 py-1 text-[10px]',
	md: 'px-4 py-2 text-sm',
};

export function FilterPillGroup<T extends string>({
	options,
	value,
	onChange,
	size = 'sm',
	className,
	'aria-label': ariaLabel = 'Filter options',
}: FilterPillGroupProps<T>) {
	return (
		<div
			role="group"
			aria-label={ariaLabel}
			className={cn('flex flex-wrap gap-1', className)}
		>
			{options.map((option) => {
				const isActive = value === option.value;

				return (
					<button
						key={option.value}
						type="button"
						aria-pressed={isActive}
						onClick={() => onChange(option.value)}
						className={cn(
							'rounded-pill font-medium transition-colors ',
							SIZE_CLASSES[size],
							isActive
								? 'bg-brand-primary text-white dark:text-black'
								: 'text-muted-foreground hover:bg-brand-tag'
						)}
					>
						{option.label}
					</button>
				);
			})}
		</div>
	);
}
