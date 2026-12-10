"use client";

import { useMemo, useState } from "react";

import { FilterPillGroup } from "@/components/shared/filter-pill-group";
import { PageHeader } from "@/components/shared/page-header";
import { StaggerChildren, StaggerItem } from "@/components/motion";
import { NotificationList } from "@/components/notifications/notification-list";
import { Button } from "@/components/ui/button";
import type { Notification } from "@/types";
import {
  filterNotifications,
  getUnreadCount,
  markAllNotificationsRead,
  markNotificationRead,
  NOTIFICATION_FILTER_OPTIONS,
  sortNotificationsByDate,
  type NotificationFilter,
} from "@/lib/notifications-utils";

interface NotificationsViewProps {
  initialNotifications: Notification[];
}

export function NotificationsView({
  initialNotifications,
}: NotificationsViewProps) {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [filter, setFilter] = useState<NotificationFilter>("all");

  const filteredNotifications = useMemo(
    () =>
      sortNotificationsByDate(filterNotifications(notifications, filter)),
    [notifications, filter],
  );

  const unreadCount = getUnreadCount(notifications);

  const handleMarkRead = (id: string) => {
    setNotifications((current) => markNotificationRead(current, id));
  };

  const handleMarkAllRead = () => {
    setNotifications((current) => markAllNotificationsRead(current));
  };

  return (
    <StaggerChildren className="space-y-5">
      <StaggerItem>
        <PageHeader
          title="Notifications"
          description={
            unreadCount > 0 ? `${unreadCount} unread` : "All caught up"
          }
          actions={
            unreadCount > 0 ? (
              <Button
                variant="ghost"
                className="w-fit text-sm font-medium text-muted-foreground hover:text-foreground"
                onClick={handleMarkAllRead}
              >
                Mark all read
              </Button>
            ) : undefined
          }
        />
      </StaggerItem>

      <StaggerItem>
        <FilterPillGroup
          options={NOTIFICATION_FILTER_OPTIONS}
          value={filter}
          onChange={setFilter}
          aria-label="Notification filters"
          className="mb-4"
        />
      </StaggerItem>

      <StaggerItem>
        <div className="max-w-2xl">
          <NotificationList
            notifications={filteredNotifications}
            onMarkRead={handleMarkRead}
          />
        </div>
      </StaggerItem>
    </StaggerChildren>
  );
}
