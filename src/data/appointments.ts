import type { Appointment } from "@/types";

import {
  appointmentCalendarMeta as generatedCalendarMeta,
  appointments as generatedAppointments,
} from "./_mock";

export const appointments: Appointment[] = generatedAppointments;

export const appointmentCalendarMeta = generatedCalendarMeta;

export function getAppointmentById(id: string): Appointment | undefined {
  return appointments.find((appointment) => appointment.id === id);
}

export function getUpcomingAppointments(): Appointment[] {
  return appointments.filter(
    (appointment) =>
      appointment.status === "confirmed" ||
      appointment.status === "pending" ||
      appointment.status === "scheduled",
  );
}

export function getAppointmentsByDate(date: string): Appointment[] {
  return appointments.filter((appointment) => appointment.date === date);
}
