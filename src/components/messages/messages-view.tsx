'use client';

import { useDeferredValue, useMemo, useState } from 'react';

import { ChatWindow } from '@/components/messages/chat-window';
import { ConversationList } from '@/components/messages/conversation-list';
import {
	ScaleIn,
	SlideLeft,
	StaggerChildren,
	StaggerItem,
} from '@/components/motion';
import {
	filterConversations,
	getMessagesForConversation,
	sortConversationsByRecent,
} from '@/lib/messages-utils';
import { cn } from '@/lib/utils';
import type { Agent, Conversation, Message, Property } from '@/types';

interface MessagesViewProps {
	conversations: Conversation[];
	messages: Message[];
	currentAgent: Agent;
	properties: Property[];
}

export function MessagesView({
	conversations,
	messages,
	currentAgent,
	properties,
}: MessagesViewProps) {
	const [activeId, setActiveId] = useState<string | null>(
		conversations[0]?.id ?? null
	);
	const [search, setSearch] = useState('');
	const [mobileShowChat, setMobileShowChat] = useState(false);

	const deferredSearch = useDeferredValue(search);

	const filteredConversations = useMemo(
		() =>
			sortConversationsByRecent(
				filterConversations(conversations, deferredSearch)
			),
		[conversations, deferredSearch]
	);

	const activeConversation =
		conversations.find((conversation) => conversation.id === activeId) ?? null;

	const activeMessages = useMemo(
		() => (activeId ? getMessagesForConversation(messages, activeId) : []),
		[messages, activeId]
	);

	const propertyThumbnail = activeConversation?.propertyId
		? properties.find(
				(property) => property.id === activeConversation.propertyId
		  )?.thumbnail
		: undefined;

	const handleSelectConversation = (id: string) => {
		setActiveId(id);
		setMobileShowChat(true);
	};

	const handleBackToList = () => {
		setMobileShowChat(false);
	};

	return (
		<StaggerChildren>
			<StaggerItem>
				<div className="grid h-[min(620px,calc(100dvh-14rem))] grid-cols-1 gap-4 md:grid-cols-3">
					<SlideLeft
						className={cn('w-full', mobileShowChat ? 'hidden md:flex' : 'flex')}
					>
						<ConversationList
							conversations={filteredConversations}
							activeId={activeId}
							search={search}
							onSearchChange={setSearch}
							onSelect={handleSelectConversation}
							className="h-full w-full"
						/>
					</SlideLeft>

					<ScaleIn
						className={cn(
							'md:col-span-2',
							mobileShowChat ? 'flex' : 'hidden md:flex'
						)}
					>
						<ChatWindow
							conversation={activeConversation}
							messages={activeMessages}
							currentAgent={currentAgent}
							propertyThumbnail={propertyThumbnail}
							onBack={handleBackToList}
							showBackButton={mobileShowChat}
							className="h-full w-full"
						/>
					</ScaleIn>
				</div>
			</StaggerItem>
		</StaggerChildren>
	);
}
