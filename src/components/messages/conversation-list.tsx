'use client';

import { SquarePen } from 'lucide-react';

import { ConversationItem } from '@/components/messages/conversation-item';
import { FadeIn } from '@/components/motion';
import { SearchInput } from '@/components/shared/search-input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import type { Conversation } from '@/types';

interface ConversationListProps {
	conversations: Conversation[];
	activeId: string | null;
	search: string;
	onSearchChange: (value: string) => void;
	onSelect: (id: string) => void;
	className?: string;
}

export function ConversationList({
	conversations,
	activeId,
	search,
	onSearchChange,
	onSelect,
	className,
}: ConversationListProps) {
	return (
		<FadeIn className="w-full">
			<Card
				className={cn(
					'flex h-full flex-col overflow-hidden border-0 shadow-card ring-foreground/10',
					className
				)}
			>
				<CardHeader className="pb-3">
					<div className="flex items-center justify-between">
						<CardTitle className="text-md">Messages</CardTitle>
						<button type="button" className="ibtn" aria-label="Compose message">
							<SquarePen className="size-3.5 text-muted-foreground" />
						</button>
					</div>

					<SearchInput
						value={search}
						onChange={onSearchChange}
						placeholder="Search messages…"
						aria-label="Search messages"
						className="mt-3 min-w-0"
						inputClassName="border-0 bg-brand-bg text-xs"
					/>
				</CardHeader>

				<CardContent className="min-h-0 flex-1 pt-0">
					<ScrollArea className="h-full pr-3">
						{conversations.length === 0 ? (
							<div className="flex min-h-[200px] flex-col items-center justify-center px-4 text-center">
								<p className="text-sm font-semibold">No conversations found</p>
								<p className="mt-1 text-xs text-muted-foreground">
									Try a different search term.
								</p>
							</div>
						) : (
							<div className="space-y-1">
								{conversations.map((conversation) => (
									<ConversationItem
										key={conversation.id}
										conversation={conversation}
										isActive={conversation.id === activeId}
										onSelect={onSelect}
									/>
								))}
							</div>
						)}
					</ScrollArea>
				</CardContent>
			</Card>
		</FadeIn>
	);
}
