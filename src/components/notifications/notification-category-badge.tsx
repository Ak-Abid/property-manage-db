import { StatusPill } from "@/components/shared/status-pill";
import type { NotificationCategory } from "@/types";
import { NOTIFICATION_CATEGORY_LABELS } from "@/lib/constants";

const CATEGORY_STYLES = {
  property: {
    bg: "bg-brand-tag dark:bg-brand-primary/20",
    text: "text-brand-primary dark:text-foreground",
  },
  client: {
    bg: "bg-blue-100 dark:bg-blue-950",
    text: "text-blue-700 dark:text-blue-400",
  },
  appointment: {
    bg: "bg-purple-100 dark:bg-purple-950",
    text: "text-purple-700 dark:text-purple-400",
  },
  revenue: {
    bg: "bg-amber-100 dark:bg-amber-950",
    text: "text-amber-700 dark:text-amber-400",
  },
} as const satisfies Record<
  NotificationCategory,
  { bg: string; text: string }
>;

interface NotificationCategoryBadgeProps {
  category: NotificationCategory;
  className?: string;
}

export function NotificationCategoryBadge({
  category,
  className,
}: NotificationCategoryBadgeProps) {
  return (
    <StatusPill
      value={category}
      label={NOTIFICATION_CATEGORY_LABELS[category]}
      styles={CATEGORY_STYLES}
      showDot={false}
      size="sm"
      className={className}
    />
  );
}
