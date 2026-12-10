'use client';

import { cn } from '@/lib/utils';

interface SettingsToggleRowProps {
	id: string;
	label: string;
	description?: string;
	checked: boolean;
	onCheckedChange: (checked: boolean) => void;
	disabled?: boolean;
}

export function SettingsToggleRow({
	id,
	label,
	description,
	checked,
	onCheckedChange,
	disabled = false,
}: SettingsToggleRowProps) {
	return (
		<div className="flex items-start justify-between gap-4">
			<div className="min-w-0 flex-1">
				<label
					htmlFor={id}
					className="text-sm font-medium leading-none text-foreground"
				>
					{label}
				</label>
				{description && (
					<p className="mt-1 text-xs text-muted-foreground">{description}</p>
				)}
			</div>
			<button
				id={id}
				type="button"
				role="switch"
				aria-checked={checked}
				disabled={disabled}
				onClick={() => onCheckedChange(!checked)}
				className={cn(
					'relative inline-flex h-6 w-11 dark:bg-black shrink-0 cursor-pointer items-center rounded-pill border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
					checked ? 'bg-brand-primary' : 'bg-brand-border'
				)}
			>
				<span
					className={cn(
						'pointer-events-none block size-5 rounded-full bg-white shadow-sm transition-transform',
						checked ? 'translate-x-5' : 'translate-x-0.5'
					)}
					aria-hidden
				/>
				<span className="sr-only">{label}</span>
			</button>
		</div>
	);
}
