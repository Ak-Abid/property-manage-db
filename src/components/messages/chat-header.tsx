"use client";

import {
  ArrowLeft,
  Home,
  MoreHorizontal,
  Phone,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { OnlineStatusDot } from "@/components/messages/online-status-dot";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import type { Conversation } from "@/types";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface ChatHeaderProps {
  conversation: Conversation;
  propertyThumbnail?: string;
  onBack?: () => void;
  showBackButton?: boolean;
}

export function ChatHeader({
  conversation,
  propertyThumbnail,
  onBack,
  showBackButton = false,
}: ChatHeaderProps) {
  const { participant } = conversation;

  return (
    <>
      <div className="flex items-center justify-between border-b border-brand-border p-4">
        <div className="flex min-w-0 items-center gap-3">
          {showBackButton && (
            <Button
              variant="ghost"
              size="icon-sm"
              className="shrink-0 rounded-pill md:hidden"
              onClick={onBack}
              aria-label="Back to conversations"
            >
              <ArrowLeft className="size-4" />
            </Button>
          )}

          <div className="relative shrink-0">
            <Avatar className="size-10">
              <AvatarFallback
                className={cn(
                  "bg-gradient-to-br text-sm font-bold text-white",
                  participant.avatarGradient,
                )}
              >
                {participant.initials}
              </AvatarFallback>
            </Avatar>
            <OnlineStatusDot isOnline={participant.isOnline} />
          </div>

          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{participant.name}</p>
            <p
              className={cn(
                "text-[10px] font-medium",
                participant.isOnline ? "text-green-500" : "text-muted-foreground",
              )}
            >
              {participant.isOnline ? "Online" : "Offline"} · Client
            </p>
          </div>
        </div>

        <div className="flex shrink-0 gap-1">
          {conversation.propertyId && (
            <Button
              variant="ghost"
              size="icon-sm"
              className="rounded-pill"
              aria-label="Linked property"
            >
              <Home className="size-3.5" />
            </Button>
          )}
          <Button
            variant="ghost"
            size="icon-sm"
            className="rounded-pill"
            aria-label="Call client"
          >
            <Phone className="size-3.5" />
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            className="rounded-pill"
            aria-label="More options"
          >
            <MoreHorizontal className="size-3.5" />
          </Button>
        </div>
      </div>

      {conversation.propertyId &&
        conversation.propertyTitle &&
        conversation.propertyPrice && (
          <div className="mx-4 mt-3 mb-1 flex items-center gap-2 rounded-xl border border-[#E8D9C0] bg-[#F8F5EF] px-3 py-2 dark:border-brand-accent/20 dark:bg-brand-accent/10">
            {propertyThumbnail && (
              <Image
                src={propertyThumbnail}
                alt=""
                width={32}
                height={32}
                className="size-8 shrink-0 rounded-lg object-cover"
              />
            )}
            <div className="min-w-0 flex-1">
              <p className="text-[10px] text-muted-foreground">Linked property</p>
              <p className="truncate text-xs font-semibold">
                {conversation.propertyTitle} · {conversation.propertyPrice}
              </p>
            </div>
            <Link
              href={`${ROUTES.listings}/${conversation.propertyId}`}
              className="shrink-0 text-[10px] font-semibold text-brand-accent"
            >
              View →
            </Link>
          </div>
        )}
    </>
  );
}
