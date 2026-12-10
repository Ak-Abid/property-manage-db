import type { Notification, NotificationCategory } from "@/types";

export type NotificationFilter = "all" | NotificationCategory;

export const NOTIFICATION_FILTER_OPTIONS: {
  value: NotificationFilter;
  label: string;
}[] = [
  { value: "all", label: "All" },
  { value: "property", label: "Property" },
  { value: "client", label: "Client" },
  { value: "appointment", label: "Appointment" },
  { value: "revenue", label: "Revenue" },
];

export function filterNotifications(
  notifications: Notification[],
  filter: NotificationFilter,
): Notification[] {
  if (filter === "all") return notifications;
  return notifications.filter(
    (notification) => notification.category === filter,
  );
}

export function sortNotificationsByDate(
  notifications: Notification[],
): Notification[] {
  return [...notifications].sort(
    (a, b) =>
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
}

export function getUnreadCount(notifications: Notification[]): number {
  return notifications.filter((notification) => !notification.read).length;
}

export function markNotificationRead(
  notifications: Notification[],
  id: string,
): Notification[] {
  return notifications.map((notification) =>
    notification.id === id ? { ...notification, read: true } : notification,
  );
}

export function markAllNotificationsRead(
  notifications: Notification[],
): Notification[] {
  return notifications.map((notification) => ({ ...notification, read: true }));
}

export const CATEGORY_BORDER: Record<NotificationCategory, string> = {
  property: "border-l-brand-primary",
  client: "border-l-blue-400",
  appointment: "border-l-purple-400",
  revenue: "border-l-brand-accent",
};

export const CATEGORY_DOT: Record<NotificationCategory, string> = {
  property: "bg-brand-primary",
  client: "bg-blue-400",
  appointment: "bg-purple-400",
  revenue: "bg-brand-accent",
};
