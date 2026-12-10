"use client";

import { useMemo, useState } from "react";
import { Plus } from "lucide-react";

import { AppointmentCalendar } from "@/components/appointments/appointment-calendar";
import { UpcomingAppointments } from "@/components/appointments/upcoming-appointments";
import { PageHeader } from "@/components/shared/page-header";
import { MotionButton, StaggerChildren, StaggerItem } from "@/components/motion";
import type { Agent, Appointment, CalendarMeta } from "@/types";
import {
  filterAppointments,
  getUpcomingCount,
  type AppointmentFilter,
} from "@/lib/appointments-utils";

interface AppointmentsViewProps {
  appointments: Appointment[];
  agents: Agent[];
  calendarMeta: CalendarMeta;
}

export function AppointmentsView({
  appointments,
  agents,
  calendarMeta,
}: AppointmentsViewProps) {
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [statusFilter, setStatusFilter] = useState<AppointmentFilter>("all");

  const filteredAppointments = useMemo(
    () =>
      filterAppointments(appointments, {
        status: statusFilter,
        selectedDay,
        month: calendarMeta.monthNumber,
        year: calendarMeta.year,
      }),
    [appointments, statusFilter, selectedDay, calendarMeta.monthNumber, calendarMeta.year],
  );

  const upcomingCount = getUpcomingCount(appointments);

  return (
    <StaggerChildren className="space-y-5">
      <StaggerItem>
        <PageHeader
          title="Appointments"
          description={`${calendarMeta.month} ${calendarMeta.year} · ${upcomingCount} upcoming`}
          actions={
            <MotionButton className="w-fit rounded-pill">
              <Plus className="size-4" />
              New Appointment
            </MotionButton>
          }
        />
      </StaggerItem>

      <StaggerItem>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <AppointmentCalendar
            meta={calendarMeta}
            selectedDay={selectedDay}
            onSelectDay={setSelectedDay}
          />

          <div className="lg:col-span-2">
            <UpcomingAppointments
              appointments={filteredAppointments}
              agents={agents}
              statusFilter={statusFilter}
              onStatusFilterChange={setStatusFilter}
              selectedDay={selectedDay}
              calendarMeta={calendarMeta}
            />
          </div>
        </div>
      </StaggerItem>
    </StaggerChildren>
  );
}
