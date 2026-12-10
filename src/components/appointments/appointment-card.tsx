"use client";

import { motion } from "framer-motion";

import { AppointmentStatusBadge } from "@/components/appointments/appointment-status-badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import type { Agent, Appointment } from "@/types";
import {
  formatAppointmentDate,
  getStatusBorderColor,
} from "@/lib/appointments-utils";
import { slideUpVariants } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface AppointmentCardProps {
  appointment: Appointment;
  agent?: Agent;
}

export function AppointmentCard({ appointment, agent }: AppointmentCardProps) {
  const { day, month, weekday } = formatAppointmentDate(appointment.date);
  const isHighlighted =
    appointment.status === "confirmed" || appointment.status === "pending";

  return (
    <motion.div
      variants={slideUpVariants}
      initial="hidden"
      animate="visible"
      layout
    >
      <div
        className={cn(
          "flex items-start gap-4 rounded-xl border-l-4 p-4 transition-shadow hover:shadow-sm",
          getStatusBorderColor(appointment.status),
          isHighlighted ? "bg-brand-tag" : "bg-card hover:bg-brand-tag/60",
        )}
      >
        <div className="w-12 shrink-0 text-center">
          <p className="text-xl font-bold">{day}</p>
          <p className="text-[10px] text-muted-foreground">{month}</p>
          <p className="text-[9px] text-muted-foreground">{weekday}</p>
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold">{appointment.title}</p>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {appointment.time}
            {appointment.endTime ? ` – ${appointment.endTime}` : ""} ·{" "}
            {appointment.location}
          </p>

          {agent && (
            <div className="mt-2 flex items-center gap-2">
              <Avatar className="size-6">
                <AvatarFallback
                  className={cn(
                    "bg-gradient-to-br text-[9px] font-bold text-white",
                    agent.avatarGradient,
                  )}
                >
                  {agent.initials}
                </AvatarFallback>
              </Avatar>
              <span className="text-xs text-muted-foreground">
                {agent.name} · Client: {appointment.clientName}
              </span>
            </div>
          )}
        </div>

        <div className="flex shrink-0 flex-col items-end gap-2">
          <AppointmentStatusBadge status={appointment.status} />
          {appointment.status === "pending" && (
            <Button
              variant="ghost"
              size="sm"
              className="h-auto px-0 py-0 text-[10px] text-muted-foreground hover:text-foreground"
            >
              Confirm
            </Button>
          )}
          {appointment.status === "confirmed" && (
            <Button
              variant="ghost"
              size="sm"
              className="h-auto px-0 py-0 text-[10px] text-muted-foreground hover:text-foreground"
            >
              Reschedule
            </Button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
