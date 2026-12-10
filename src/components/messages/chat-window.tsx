"use client";

import { motion } from "framer-motion";
import { AnimatePresence } from "framer-motion";

import { ChatHeader } from "@/components/messages/chat-header";
import { ChatInput } from "@/components/messages/chat-input";
import { MessageBubble } from "@/components/messages/message-bubble";
import { TypingIndicator } from "@/components/messages/typing-indicator";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { Agent, Conversation, Message } from "@/types";
import { fadeVariants, staggerContainerVariants } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface ChatWindowProps {
  conversation: Conversation | null;
  messages: Message[];
  currentAgent: Agent;
  propertyThumbnail?: string;
  onBack?: () => void;
  showBackButton?: boolean;
  className?: string;
}

export function ChatWindow({
  conversation,
  messages,
  currentAgent,
  propertyThumbnail,
  onBack,
  showBackButton = false,
  className,
}: ChatWindowProps) {
  if (!conversation) {
    return (
      <Card
        className={cn(
          "flex h-full items-center justify-center border-0 shadow-card ring-foreground/10",
          className,
        )}
      >
        <div className="px-6 text-center">
          <p className="text-sm font-semibold">Select a conversation</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Choose a client from the list to start chatting.
          </p>
        </div>
      </Card>
    );
  }

  return (
    <Card
      className={cn(
        "flex h-full flex-col overflow-hidden border-0 shadow-card ring-foreground/10",
        className,
      )}
    >
      <ChatHeader
        conversation={conversation}
        propertyThumbnail={propertyThumbnail}
        onBack={onBack}
        showBackButton={showBackButton}
      />

      <ScrollArea className="min-h-0 flex-1 px-4 py-3">
        <AnimatePresence mode="wait">
          <motion.div
            key={conversation.id}
            variants={staggerContainerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="space-y-4 pr-3"
          >
            {messages.map((message) => (
              <motion.div key={message.id} variants={fadeVariants}>
                <MessageBubble
                  message={message}
                  participant={conversation.participant}
                  currentAgent={currentAgent}
                />
              </motion.div>
            ))}

            {conversation.isTyping && conversation.participant.isOnline && (
              <TypingIndicator participant={conversation.participant} />
            )}
          </motion.div>
        </AnimatePresence>
      </ScrollArea>

      <ChatInput />
    </Card>
  );
}
