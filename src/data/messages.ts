import type { Conversation, Message } from "@/types";

import {
  conversations as generatedConversations,
  messages as generatedMessages,
} from "./_mock";

export const conversations: Conversation[] = generatedConversations;

export const messages: Message[] = generatedMessages;

export function getConversationById(id: string): Conversation | undefined {
  return conversations.find((conversation) => conversation.id === id);
}

export function getMessagesByConversation(conversationId: string): Message[] {
  return messages.filter(
    (message) => message.conversationId === conversationId,
  );
}

export function getUnreadMessageCount(): number {
  return conversations.reduce(
    (total, conversation) => total + conversation.unreadCount,
    0,
  );
}
