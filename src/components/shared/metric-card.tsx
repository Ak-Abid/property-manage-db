import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
} from '@/components/ui/card';
import { cn } from '@/lib/utils';

export type MetricCardVariant = 'default' | 'dark' | 'accent';

const VARIANT_STYLES: Record<MetricCardVariant, string> = {
	default: 'bg-card ring-foreground/10',
	dark: 'bg-brand-primary dark:bg-card dark:ring-foreground/10 text-white ring-brand-primary [&_.text-muted-foreground]:text-white/60',
	accent:
		'bg-brand-accent text-white ring-brand-accent [&_.text-muted-foreground]:text-white/70',
};

interface MetricCardProps {
	label: string;
	value: React.ReactNode;
	sublabel?: string;
	variant?: MetricCardVariant;
	badge?: React.ReactNode;
	progressPercent?: number;
	progressVariant?: 'primary' | 'accent';
	className?: string;
	minHeight?: string;
}

export function MetricCard({
	label,
	value,
	sublabel,
	variant = 'default',
	badge,
	progressPercent,
	progressVariant = 'primary',
	className,
	minHeight = 'min-h-[108px]',
}: MetricCardProps) {
	const isDefault = variant === 'default';

	return (
		<Card
			className={cn(
				'surface-card-hover justify-between border-0 shadow-card',
				minHeight,
				VARIANT_STYLES[variant],
				className
			)}
		>
			<CardHeader className="pb-0">
				<div className="flex items-center justify-between gap-2">
					<CardDescription
						className={cn(
							'text-xs font-medium',
							!isDefault && 'text-inherit opacity-70'
						)}
					>
						{label}
					</CardDescription>
					{badge}
				</div>
			</CardHeader>
			<CardContent className="pt-2">
				<div className="text-metric tracking-tight">{value}</div>

				{progressPercent !== undefined && (
					<div
						role="progressbar"
						aria-valuenow={progressPercent}
						aria-valuemin={0}
						aria-valuemax={100}
						aria-label={`${label} progress`}
						className={cn(
							'mt-3 h-1.5 rounded-pill',
							progressVariant === 'primary' ? 'bar-primary' : 'bar-accent'
						)}
						style={{ width: `${progressPercent}%` }}
					/>
				)}

				{sublabel && (
					<p
						className={cn(
							'mt-1.5 text-[10px]',
							isDefault ? 'text-muted-foreground' : 'opacity-70'
						)}
					>
						{sublabel}
					</p>
				)}
			</CardContent>
		</Card>
	);
}
