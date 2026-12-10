import type { ActivityStatus } from "./common";

export type ActivityType =
  | "deal_closed"
  | "new_client"
  | "new_listing"
  | "appointment_booked"
  | "offer_declined";

export interface Activity {
  id: string;
  type: ActivityType;
  title: string;
  subtitle: string;
  timestamp: string;
  status?: ActivityStatus;
}
