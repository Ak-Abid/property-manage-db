import type { Metadata } from "next";

import { NotificationsView } from "@/components/notifications/notifications-view";
import { notifications } from "@/data";

export const metadata: Metadata = {
  title: "Notifications",
  description: "Activity alerts and system notifications",
};

export default function NotificationsPage() {
  return <NotificationsView initialNotifications={notifications} />;
}
