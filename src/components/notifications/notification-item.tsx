"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Bell,
  Building2,
  Calendar,
  Check,
  DollarSign,
  Layers,
  Mail,
  Shield,
  User,
  type LucideIcon,
} from "lucide-react";

import { NotificationCategoryBadge } from "@/components/notifications/notification-category-badge";
import type { Notification } from "@/types";
import { formatRelativeTime } from "@/lib/format";
import {
  CATEGORY_DOT,
} from "@/lib/notifications-utils";
import { slideUpVariants } from "@/lib/motion";
import { cn } from "@/lib/utils";

const ACCENT_BORDER: Record<Notification["accentColor"], string> = {
  black: "border-l-brand-primary",
  gold: "border-l-brand-accent",
  blue: "border-l-blue-400",
  amber: "border-l-amber-400",
  green: "border-l-green-500",
  purple: "border-l-purple-400",
};

const ICON_CONFIG: Record<
  Notification["accentColor"],
  { icon: LucideIcon; bg: string; stroke: string }
> = {
  black: { icon: Check, bg: "bg-brand-primary", stroke: "text-white" },
  gold: { icon: DollarSign, bg: "bg-brand-accent", stroke: "text-white" },
  blue: { icon: Mail, bg: "bg-blue-100 dark:bg-blue-950", stroke: "text-blue-600" },
  amber: { icon: Bell, bg: "bg-amber-100 dark:bg-amber-950", stroke: "text-amber-600" },
  green: { icon: Shield, bg: "bg-green-100 dark:bg-green-950", stroke: "text-green-600" },
  purple: { icon: Calendar, bg: "bg-purple-100 dark:bg-purple-950", stroke: "text-purple-600" },
};

const CATEGORY_ICON: Record<
  Notification["category"],
  LucideIcon
> = {
  property: Building2,
  client: User,
  appointment: Calendar,
  revenue: Layers,
};

interface NotificationItemProps {
  notification: Notification;
  onMarkRead: (id: string) => void;
}

export function NotificationItem({
  notification,
  onMarkRead,
}: NotificationItemProps) {
  const config = ICON_CONFIG[notification.accentColor];
  const Icon = config.icon;
  const CategoryIcon = CATEGORY_ICON[notification.category];
  const borderClass = notification.read
    ? "border-l-transparent"
    : ACCENT_BORDER[notification.accentColor];

  const content = (
    <motion.div
      layout
      variants={slideUpVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      onClick={() => {
        if (!notification.read) onMarkRead(notification.id);
      }}
      className={cn(
        "flex gap-4 rounded-2xl border-l-4 bg-card p-4 transition-all",
        borderClass,
        !notification.read && "shadow-sm ring-1 ring-foreground/5",
        notification.read && "opacity-75 hover:opacity-100",
        notification.link && "cursor-pointer hover:shadow-sm",
        !notification.link && !notification.read && "cursor-pointer",
      )}
    >
      <div
        className={cn(
          "flex size-10 shrink-0 items-center justify-center rounded-full",
          config.bg,
        )}
      >
        <Icon className={cn("size-3.5", config.stroke)} />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <p
            className={cn(
              "text-sm",
              !notification.read ? "font-semibold" : "font-medium",
            )}
          >
            {notification.title}
          </p>
          <NotificationCategoryBadge category={notification.category} />
        </div>
        <p className="mt-0.5 text-xs text-muted-foreground">
          {notification.description}
        </p>
        <div className="mt-2 flex items-center gap-2 text-[10px] text-muted-foreground">
          <CategoryIcon className="size-3" />
          <span>{formatRelativeTime(notification.createdAt)}</span>
        </div>
      </div>

      {!notification.read && (
        <span
          className={cn(
            "mt-1.5 size-2 shrink-0 rounded-full",
            CATEGORY_DOT[notification.category],
          )}
          aria-label="Unread"
        />
      )}
    </motion.div>
  );

  if (notification.link) {
    return (
      <Link href={notification.link} className="block">
        {content}
      </Link>
    );
  }

  return content;
}
