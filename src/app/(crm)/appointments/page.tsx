import type { Metadata } from "next";

import { AppointmentsView } from "@/components/appointments/appointments-view";
import { agents, appointmentCalendarMeta, appointments } from "@/data";

export const metadata: Metadata = {
  title: "Appointments",
  description: "Manage property viewings and meetings",
};

export default function AppointmentsPage() {
  return (
    <AppointmentsView
      appointments={appointments}
      agents={agents}
      calendarMeta={appointmentCalendarMeta}
    />
  );
}
