import type { MessageType } from "./common";

export interface ConversationParticipant {
  id: string;
  name: string;
  initials: string;
  avatarGradient: string;
  isOnline: boolean;
  role: "client" | "agent";
}

export interface Conversation {
  id: string;
  participant: ConversationParticipant;
  propertyId?: string;
  propertyTitle?: string;
  propertyPrice?: string;
  lastMessage: string;
  lastMessageAt: string;
  unreadCount: number;
  isTyping?: boolean;
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  senderName: string;
  content: string;
  timestamp: string;
  read: boolean;
  type: MessageType;
  metadata?: Record<string, string>;
}
