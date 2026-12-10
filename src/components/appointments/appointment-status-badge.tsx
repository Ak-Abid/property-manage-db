import { StatusPill } from "@/components/shared/status-pill";
import type { AppointmentStatus } from "@/types";
import { APPOINTMENT_STATUS_LABELS } from "@/lib/constants";
import { cn } from "@/lib/utils";

const STATUS_STYLES = {
  confirmed: {
    dot: "bg-green-500",
    bg: "bg-green-100 dark:bg-green-950",
    text: "text-green-700 dark:text-green-400",
  },
  pending: {
    dot: "bg-orange-400",
    bg: "bg-orange-100 dark:bg-orange-950",
    text: "text-orange-700 dark:text-orange-400",
  },
  cancelled: {
    dot: "bg-red-500",
    bg: "bg-red-100 dark:bg-red-950",
    text: "text-red-700 dark:text-red-400",
  },
  scheduled: {
    dot: "bg-blue-400",
    bg: "bg-blue-100 dark:bg-blue-950",
    text: "text-blue-700 dark:text-blue-400",
  },
} as const satisfies Record<
  AppointmentStatus,
  { dot: string; bg: string; text: string }
>;

interface AppointmentStatusBadgeProps {
  status: AppointmentStatus;
  className?: string;
}

export function AppointmentStatusBadge({
  status,
  className,
}: AppointmentStatusBadgeProps) {
  return (
    <StatusPill
      value={status}
      label={APPOINTMENT_STATUS_LABELS[status]}
      styles={STATUS_STYLES}
      size="sm"
      className={cn("py-1", className)}
    />
  );
}
