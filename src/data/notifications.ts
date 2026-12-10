import type { Notification } from "@/types";

import { notifications as generatedNotifications } from "./_mock";

export const notifications: Notification[] = generatedNotifications;

export function getNotificationById(id: string): Notification | undefined {
  return notifications.find((notification) => notification.id === id);
}

export function getUnreadNotifications(): Notification[] {
  return notifications.filter((notification) => !notification.read);
}

export function getUnreadNotificationCount(): number {
  return getUnreadNotifications().length;
}
