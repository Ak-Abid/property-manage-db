import type { Conversation, Message } from "@/types";

export const CURRENT_AGENT_ID = "agent-1";

export function filterConversations(
  conversations: Conversation[],
  query: string,
): Conversation[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return conversations;

  return conversations.filter(
    (conversation) =>
      conversation.participant.name.toLowerCase().includes(normalized) ||
      conversation.lastMessage.toLowerCase().includes(normalized) ||
      conversation.propertyTitle?.toLowerCase().includes(normalized),
  );
}

export function sortConversationsByRecent(
  conversations: Conversation[],
): Conversation[] {
  return [...conversations].sort(
    (a, b) =>
      new Date(b.lastMessageAt).getTime() -
      new Date(a.lastMessageAt).getTime(),
  );
}

export function getMessagesForConversation(
  messages: Message[],
  conversationId: string,
): Message[] {
  return messages
    .filter((message) => message.conversationId === conversationId)
    .sort(
      (a, b) =>
        new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime(),
    );
}

export function isAgentMessage(message: Message): boolean {
  return (
    message.senderId.startsWith("agent-") || message.senderId === CURRENT_AGENT_ID
  );
}

export function formatConversationListTime(isoDate: string): string {
  const date = new Date(isoDate);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMinutes = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffMinutes < 1) return "now";
  if (diffMinutes < 60) return `${diffMinutes}m`;
  if (diffHours < 24) return `${diffHours}h`;
  if (diffDays < 7) return `${diffDays}d`;

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

export function formatMessageTime(isoDate: string): string {
  return new Date(isoDate).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
}

export function formatAppointmentCardDate(date: string): string {
  return new Date(`${date}T12:00:00`).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
}
