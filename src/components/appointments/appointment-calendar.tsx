'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';

import { ScaleIn } from '@/components/motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { buildCalendarDays } from '@/lib/appointments-utils';
import { cn } from '@/lib/utils';
import type { CalendarMeta } from '@/types';

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

interface AppointmentCalendarProps {
	meta: CalendarMeta;
	selectedDay: number | null;
	onSelectDay: (day: number | null) => void;
}

export function AppointmentCalendar({
	meta,
	selectedDay,
	onSelectDay,
}: AppointmentCalendarProps) {
	const days = buildCalendarDays(meta);

	return (
		<ScaleIn>
			<Card className="border-0 shadow-card ring-foreground/10">
				<CardHeader className="pb-3">
					<div className="flex items-center justify-between">
						<Button
							variant="ghost"
							size="icon-sm"
							className="rounded-pill"
							aria-label="Previous month"
						>
							<ChevronLeft className="size-3.5" aria-hidden />
						</Button>
						<CardTitle className="text-md">
							{meta.month} {meta.year}
						</CardTitle>
						<Button
							variant="ghost"
							size="icon-sm"
							className="rounded-pill"
							aria-label="Next month"
						>
							<ChevronRight className="size-3.5" aria-hidden />
						</Button>
					</div>
				</CardHeader>
				<CardContent>
					<div className="mb-2 grid grid-cols-7 text-center" role="row">
						{WEEKDAYS.map((day) => (
							<span
								key={day}
								className="py-1 text-[10px] font-medium text-muted-foreground"
								role="columnheader"
							>
								{day}
							</span>
						))}
					</div>

					<div
						className="grid grid-cols-7 gap-y-1"
						role="grid"
						aria-label={`${meta.month} ${meta.year} calendar`}
					>
						{days.map((day, index) =>
							day.isEmpty ? (
								<div
									key={`empty-${index}`}
									className="h-8"
									role="presentation"
								/>
							) : (
								<button
									key={day.date}
									type="button"
									role="gridcell"
									aria-selected={selectedDay === day.date}
									aria-label={`${meta.month} ${day.date}, ${meta.year}${
										day.hasAppointment ? ', has appointments' : ''
									}${day.isToday ? ', today' : ''}`}
									onClick={() =>
										onSelectDay(selectedDay === day.date ? null : day.date)
									}
									className={cn(
										'relative mx-auto flex size-8 items-center  justify-center rounded-pill text-xs font-medium transition-colors',
										day.isToday &&
											'bg-brand-primary text-white dark:text-black',
										!day.isToday &&
											selectedDay === day.date &&
											'bg-brand-accent text-white',
										!day.isToday &&
											selectedDay !== day.date &&
											'text-foreground hover:bg-brand-tag'
									)}
								>
									{day.date}
									{day.hasAppointment &&
										!day.isToday &&
										selectedDay !== day.date && (
											<span
												className="absolute bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-brand-accent"
												aria-hidden
											/>
										)}
								</button>
							)
						)}
					</div>

					<div className="mt-4 grid grid-cols-3 gap-2 border-t border-brand-border-subtle pt-4">
						<Stat value={String(meta.stats.upcoming)} label="Upcoming" />
						<Stat value={String(meta.stats.pending)} label="Pending" accent />
						<Stat value={String(meta.stats.thisMonth)} label="This month" />
					</div>
				</CardContent>
			</Card>
		</ScaleIn>
	);
}

function Stat({
	value,
	label,
	accent = false,
}: {
	value: string;
	label: string;
	accent?: boolean;
}) {
	return (
		<div className="text-center">
			<p
				className={cn(
					'text-base font-bold',
					accent ? 'text-brand-accent' : 'text-foreground'
				)}
			>
				{value}
			</p>
			<p className="text-[9px] text-muted-foreground">{label}</p>
		</div>
	);
}
