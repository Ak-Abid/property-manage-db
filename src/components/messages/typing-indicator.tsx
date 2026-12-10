'use client';

import { motion } from 'framer-motion';

import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import type { ConversationParticipant } from '@/types';

interface TypingIndicatorProps {
	participant: ConversationParticipant;
}

export function TypingIndicator({ participant }: TypingIndicatorProps) {
	return (
		<div className="flex gap-3">
			<Avatar className="mt-1 size-8 shrink-0">
				<AvatarFallback
					className={cn(
						'bg-gradient-to-br text-[10px] font-bold text-white ',
						participant.avatarGradient
					)}
				>
					{participant.initials}
				</AvatarFallback>
			</Avatar>

			<div>
				<div className="bubble-in inline-flex items-center gap-1 px-4 py-3">
					{[0, 1, 2].map((index) => (
						<motion.span
							key={index}
							className="size-1.5 rounded-full bg-muted-foreground"
							animate={{ y: [0, -4, 0], opacity: [0.5, 1, 0.5] }}
							transition={{
								repeat: Infinity,
								duration: 0.8,
								delay: index * 0.15,
								ease: 'easeInOut',
							}}
						/>
					))}
				</div>
				<p className="mt-1 ml-1 text-[10px] text-muted-foreground">Typing…</p>
			</div>
		</div>
	);
}
