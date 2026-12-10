"use client";

import { AnimatePresence, motion } from "framer-motion";

import { AppointmentCard } from "@/components/appointments/appointment-card";
import { FilterPillGroup } from "@/components/shared/filter-pill-group";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Agent, Appointment, CalendarMeta } from "@/types";
import {
  APPOINTMENT_FILTER_OPTIONS,
  type AppointmentFilter,
} from "@/lib/appointments-utils";
import { fadeVariants, staggerContainerVariants } from "@/lib/motion";

interface UpcomingAppointmentsProps {
  appointments: Appointment[];
  agents: Agent[];
  statusFilter: AppointmentFilter;
  onStatusFilterChange: (filter: AppointmentFilter) => void;
  selectedDay: number | null;
  calendarMeta: CalendarMeta;
}

export function UpcomingAppointments({
  appointments,
  agents,
  statusFilter,
  onStatusFilterChange,
  selectedDay,
  calendarMeta,
}: UpcomingAppointmentsProps) {
  const agentMap = new Map(agents.map((agent) => [agent.id, agent]));

  return (
    <Card className="border-0 shadow-card ring-foreground/10">
      <CardHeader className="pb-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <CardTitle className="text-md">Upcoming Appointments</CardTitle>
            {selectedDay && (
              <p className="mt-0.5 text-xs text-muted-foreground">
                Showing appointments for {calendarMeta.month} {selectedDay},{" "}
                {calendarMeta.year}
              </p>
            )}
          </div>
          <FilterPillGroup
            options={APPOINTMENT_FILTER_OPTIONS}
            value={statusFilter}
            onChange={onStatusFilterChange}
            aria-label="Appointment status filters"
          />
        </div>
      </CardHeader>
      <CardContent>
        <AnimatePresence mode="wait">
          {appointments.length === 0 ? (
            <motion.div
              key="empty"
              variants={fadeVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="flex min-h-[200px] flex-col items-center justify-center rounded-xl border border-dashed border-brand-border px-6 text-center"
            >
              <p className="text-sm font-semibold">No appointments found</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Try a different filter or select another day on the calendar.
              </p>
            </motion.div>
          ) : (
            <motion.div
              key={`${statusFilter}-${selectedDay ?? "all"}`}
              variants={staggerContainerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="space-y-3"
            >
              {appointments.map((appointment) => (
                <AppointmentCard
                  key={appointment.id}
                  appointment={appointment}
                  agent={agentMap.get(appointment.agentId)}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </CardContent>
    </Card>
  );
}
