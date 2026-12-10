import type { NotificationCategory } from "./common";

export interface Notification {
  id: string;
  title: string;
  description: string;
  category: NotificationCategory;
  read: boolean;
  createdAt: string;
  propertyId?: string;
  link?: string;
  accentColor: "black" | "gold" | "blue" | "amber" | "green" | "purple";
}
