export type ListingType = "sale" | "rent";

export type PropertyType = "house" | "apartment" | "villa" | "studio";

export type PropertyStatus =
  | "active"
  | "pending"
  | "review"
  | "sold"
  | "rented";

export type AppointmentStatus =
  | "confirmed"
  | "pending"
  | "scheduled"
  | "cancelled";

export type AppointmentType =
  | "viewing"
  | "signing"
  | "inspection"
  | "open_house";

export type NotificationCategory =
  | "property"
  | "client"
  | "appointment"
  | "revenue";

export type ActivityStatus =
  | "closed"
  | "new"
  | "declined"
  | "scheduled";

export type MessageType = "text" | "appointment_card" | "system";

export interface Address {
  street: string;
  city: string;
  state: string;
  zip: string;
}

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface NavItem {
  label: string;
  href: string;
  icon: string;
}
