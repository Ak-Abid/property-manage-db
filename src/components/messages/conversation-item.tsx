"use client";

import { motion } from "framer-motion";

import { OnlineStatusDot } from "@/components/messages/online-status-dot";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import type { Conversation } from "@/types";
import { formatConversationListTime } from "@/lib/messages-utils";
import { cn } from "@/lib/utils";

interface ConversationItemProps {
  conversation: Conversation;
  isActive: boolean;
  onSelect: (id: string) => void;
}

export function ConversationItem({
  conversation,
  isActive,
  onSelect,
}: ConversationItemProps) {
  const { participant } = conversation;

  return (
    <motion.button
      type="button"
      layout
      onClick={() => onSelect(conversation.id)}
      className={cn(
        "flex w-full items-center gap-3 rounded-xl p-2.5 text-left transition-colors",
        isActive ? "bg-brand-tag" : "hover:bg-brand-tag/70",
      )}
    >
      <div className="relative shrink-0">
        <Avatar className="size-10">
          <AvatarFallback
            className={cn(
              "bg-gradient-to-br text-xs font-bold text-white",
              participant.avatarGradient,
            )}
          >
            {participant.initials}
          </AvatarFallback>
        </Avatar>
        <OnlineStatusDot isOnline={participant.isOnline} />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-2">
          <p className="truncate text-sm font-semibold">{participant.name}</p>
          <span className="shrink-0 text-[10px] text-muted-foreground">
            {formatConversationListTime(conversation.lastMessageAt)}
          </span>
        </div>
        <p className="truncate text-xs text-muted-foreground">
          {conversation.isTyping ? (
            <span className="font-medium text-brand-accent">Typing…</span>
          ) : (
            conversation.lastMessage
          )}
        </p>
      </div>

      {conversation.unreadCount > 0 && (
        <Badge className="size-[18px] shrink-0 rounded-full p-0 text-[9px] font-bold">
          {conversation.unreadCount}
        </Badge>
      )}
    </motion.button>
  );
}
