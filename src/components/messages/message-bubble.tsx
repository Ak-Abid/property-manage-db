'use client';

import { Calendar, CheckCheck } from 'lucide-react';

import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
	formatAppointmentCardDate,
	formatMessageTime,
	isAgentMessage,
} from '@/lib/messages-utils';
import { cn } from '@/lib/utils';
import type { Agent, ConversationParticipant, Message } from '@/types';

interface MessageBubbleProps {
	message: Message;
	participant: ConversationParticipant;
	currentAgent: Agent;
}

export function MessageBubble({
	message,
	participant,
	currentAgent,
}: MessageBubbleProps) {
	if (message.type === 'appointment_card') {
		return (
			<AppointmentCardBubble message={message} participant={participant} />
		);
	}

	const fromAgent = isAgentMessage(message);
	const senderInitials = fromAgent
		? currentAgent.initials
		: participant.initials;
	const senderGradient = fromAgent
		? 'bg-brand-primary text-white dark:text-black'
		: cn('bg-gradient-to-br text-white ', participant.avatarGradient);

	return (
		<div className={cn('flex gap-3', fromAgent && 'flex-row-reverse')}>
			<Avatar className="mt-1 size-8 shrink-0">
				<AvatarFallback
					className={cn('text-[10px] font-bold ', senderGradient)}
				>
					{senderInitials}
				</AvatarFallback>
			</Avatar>

			<div className={cn(fromAgent && 'flex flex-col items-end')}>
				<div
					className={cn(
						'inline-block max-w-[85%] p-3 sm:max-w-[80%] ',
						fromAgent ? 'bubble-out' : 'bubble-in'
					)}
				>
					<p className="text-sm">{message.content}</p>
				</div>
				<p className="mt-1 ml-1 text-[10px] text-muted-foreground">
					{formatMessageTime(message.timestamp)}
					{fromAgent && (
						<span className="ml-1 inline-flex items-center gap-0.5">
							· <CheckCheck className="size-3" />
						</span>
					)}
				</p>
			</div>
		</div>
	);
}

function AppointmentCardBubble({
	message,
	participant,
}: {
	message: Message;
	participant: ConversationParticipant;
}) {
	const date = message.metadata?.date ?? '';
	const time = message.metadata?.time ?? '';
	const location = message.metadata?.location ?? '';

	return (
		<div className="flex gap-3">
			<Avatar className="mt-1 size-8 shrink-0">
				<AvatarFallback
					className={cn(
						'bg-gradient-to-br text-[10px] font-bold text-white',
						participant.avatarGradient
					)}
				>
					{participant.initials}
				</AvatarFallback>
			</Avatar>

			<div>
				<div className="max-w-[280px] rounded-2xl border border-brand-border bg-card p-3 shadow-sm">
					<div className="mb-2 flex items-center gap-2">
						<div className="flex size-6 items-center justify-center rounded-full bg-brand-primary">
							<Calendar className="size-2.5 text-white" />
						</div>
						<span className="text-xs font-semibold">Viewing Confirmed</span>
					</div>
					<p className="text-xs text-foreground/80">
						{date ? formatAppointmentCardDate(date) : 'Scheduled viewing'}
						{time ? ` · ${time}` : ''}
					</p>
					{location && (
						<p className="text-xs text-muted-foreground">{location}</p>
					)}
					<div className="mt-2 flex gap-1.5">
						<Button size="sm" className="h-7 flex-1 rounded-pill text-[10px]">
							Add to calendar
						</Button>
						<Button
							variant="outline"
							size="sm"
							className="h-7 flex-1 rounded-pill text-[10px]"
						>
							Reschedule
						</Button>
					</div>
				</div>
				<p className="mt-1 ml-1 text-[10px] text-muted-foreground">
					{formatMessageTime(message.timestamp)}
				</p>
			</div>
		</div>
	);
}
