import { AppShell } from "@/components/shared/app-shell";
import { getUnreadMessageCount, getUnreadNotificationCount } from "@/data";

export default function CrmLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const unreadCounts = {
    messages: getUnreadMessageCount(),
    notifications: getUnreadNotificationCount(),
  };

  return <AppShell unreadCounts={unreadCounts}>{children}</AppShell>;
}
