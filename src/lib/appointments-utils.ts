import type { Appointment, AppointmentStatus, CalendarMeta } from "@/types";

export type AppointmentFilter = "all" | AppointmentStatus;

export const APPOINTMENT_FILTER_OPTIONS: {
  value: AppointmentFilter;
  label: string;
}[] = [
  { value: "all", label: "All" },
  { value: "confirmed", label: "Confirmed" },
  { value: "pending", label: "Pending" },
  { value: "cancelled", label: "Cancelled" },
];

export type { CalendarMeta };

export function buildCalendarDays(meta: CalendarMeta) {
  const days: {
    date: number;
    isToday: boolean;
    hasAppointment: boolean;
    isEmpty: boolean;
  }[] = [];

  for (let i = 0; i < meta.startOffset; i += 1) {
    days.push({ date: 0, isToday: false, hasAppointment: false, isEmpty: true });
  }

  for (let date = 1; date <= meta.daysInMonth; date += 1) {
    days.push({
      date,
      isToday: date === meta.today,
      hasAppointment: meta.daysWithAppointments.includes(date),
      isEmpty: false,
    });
  }

  return days;
}

export function formatAppointmentDate(date: string): {
  day: string;
  month: string;
  weekday: string;
} {
  const parsed = new Date(`${date}T12:00:00`);
  return {
    day: parsed.getDate().toString().padStart(2, "0"),
    month: parsed.toLocaleDateString("en-US", { month: "short" }),
    weekday: parsed.toLocaleDateString("en-US", { weekday: "short" }),
  };
}

export function sortAppointmentsByDate(
  appointments: Appointment[],
): Appointment[] {
  return [...appointments].sort((a, b) => {
    const dateCompare = a.date.localeCompare(b.date);
    if (dateCompare !== 0) return dateCompare;
    return a.time.localeCompare(b.time);
  });
}

export function filterAppointments(
  appointments: Appointment[],
  options: {
    status: AppointmentFilter;
    selectedDay?: number | null;
    month: number;
    year: number;
  },
): Appointment[] {
  let filtered = [...appointments];

  if (options.selectedDay) {
    const isoDate = `${options.year}-${String(options.month).padStart(2, "0")}-${String(options.selectedDay).padStart(2, "0")}`;
    filtered = filtered.filter((appointment) => appointment.date === isoDate);
  }

  if (options.status !== "all") {
    filtered = filtered.filter(
      (appointment) => appointment.status === options.status,
    );
  }

  return sortAppointmentsByDate(filtered);
}

export function getUpcomingCount(appointments: Appointment[]): number {
  return appointments.filter(
    (appointment) =>
      appointment.status === "confirmed" ||
      appointment.status === "pending" ||
      appointment.status === "scheduled",
  ).length;
}

export function getStatusBorderColor(status: AppointmentStatus): string {
  switch (status) {
    case "confirmed":
      return "border-l-brand-primary";
    case "pending":
      return "border-l-brand-accent";
    case "cancelled":
      return "border-l-red-400";
    case "scheduled":
      return "border-l-blue-400";
    default:
      return "border-l-brand-border";
  }
}
