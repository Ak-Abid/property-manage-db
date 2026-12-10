"use client";

import Link from "next/link";
import { Bell } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface NotificationButtonProps {
  unreadCount: number;
  className?: string;
}

export function NotificationButton({
  unreadCount,
  className,
}: NotificationButtonProps) {
  return (
    <Button
      variant="ghost"
      size="icon-sm"
      className={cn("relative rounded-pill", className)}
      asChild
    >
      <Link
        href={ROUTES.notifications}
        aria-label={
          unreadCount > 0
            ? `Notifications, ${unreadCount} unread`
            : "Notifications"
        }
      >
        <Bell className="size-[15px] text-brand-muted" aria-hidden />
        {unreadCount > 0 && (
          <span className="absolute top-1.5 right-1.5 flex size-2" aria-hidden>
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-red-400 opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-red-500" />
          </span>
        )}
      </Link>
    </Button>
  );
}
