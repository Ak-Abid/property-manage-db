import type { AppointmentStatus, AppointmentType } from "./common";

export interface Appointment {
  id: string;
  title: string;
  type: AppointmentType;
  propertyId: string;
  propertyTitle: string;
  date: string;
  time: string;
  endTime?: string;
  location: string;
  agentId: string;
  clientId: string;
  clientName: string;
  status: AppointmentStatus;
  notes?: string;
}

export interface CalendarDay {
  date: number;
  isToday: boolean;
  hasAppointment: boolean;
  isCurrentMonth: boolean;
}

export interface CalendarMeta {
  month: string;
  monthNumber: number;
  year: number;
  daysInMonth: number;
  startOffset: number;
  today: number;
  daysWithAppointments: number[];
  stats: {
    upcoming: number;
    pending: number;
    thisMonth: number;
  };
}
