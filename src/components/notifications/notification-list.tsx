"use client";

import { AnimatePresence, motion } from "framer-motion";

import { NotificationItem } from "@/components/notifications/notification-item";
import type { Notification } from "@/types";
import { fadeVariants, staggerContainerVariants } from "@/lib/motion";

interface NotificationListProps {
  notifications: Notification[];
  onMarkRead: (id: string) => void;
}

export function NotificationList({
  notifications,
  onMarkRead,
}: NotificationListProps) {
  return (
    <AnimatePresence mode="wait">
      {notifications.length === 0 ? (
        <motion.div
          key="empty"
          variants={fadeVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="flex min-h-[240px] flex-col items-center justify-center rounded-2xl border border-dashed border-brand-border px-6 text-center"
        >
          <p className="text-sm font-semibold">No notifications</p>
          <p className="mt-1 text-xs text-muted-foreground">
            You&apos;re all caught up in this category.
          </p>
        </motion.div>
      ) : (
        <motion.div
          key="list"
          variants={staggerContainerVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="space-y-3"
        >
          <AnimatePresence initial={false}>
            {notifications.map((notification) => (
              <NotificationItem
                key={notification.id}
                notification={notification}
                onMarkRead={onMarkRead}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
