import { StatusPill } from "@/components/shared/status-pill";
import type { PropertyStatus } from "@/types";
import { PROPERTY_STATUS_LABELS } from "@/lib/constants";

const STATUS_STYLES = {
  active: {
    dot: "bg-green-500",
    bg: "bg-green-100 dark:bg-green-950",
    text: "text-green-700 dark:text-green-400",
  },
  pending: {
    dot: "bg-orange-400",
    bg: "bg-orange-100 dark:bg-orange-950",
    text: "text-orange-700 dark:text-orange-400",
  },
  review: {
    dot: "bg-blue-400",
    bg: "bg-blue-100 dark:bg-blue-950",
    text: "text-blue-700 dark:text-blue-400",
  },
  sold: {
    dot: "bg-brand-accent",
    bg: "bg-brand-accent-muted",
    text: "text-brand-primary",
  },
  rented: {
    dot: "bg-purple-400",
    bg: "bg-purple-100 dark:bg-purple-950",
    text: "text-purple-700 dark:text-purple-400",
  },
} as const satisfies Record<
  PropertyStatus,
  { dot: string; bg: string; text: string }
>;

interface StatusBadgeProps {
  status: PropertyStatus;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  return (
    <StatusPill
      value={status}
      label={PROPERTY_STATUS_LABELS[status]}
      styles={STATUS_STYLES}
      className={className}
    />
  );
}
