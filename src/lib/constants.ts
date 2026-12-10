export const APP_NAME = "Aurex Living";
export const APP_DESCRIPTION =
  "Real estate CRM dashboard for property management and sales.";

export const ROUTES = {
  home: "/",
  dashboard: "/dashboard",
  listings: "/listings",
  listingDetail: (id: string) => `/listings/${id}`,
  appointments: "/appointments",
  messages: "/messages",
  notifications: "/notifications",
  agents: "/agents",
  settings: "/settings",
} as const;

export const MAIN_NAV_ITEMS = [
  { label: "Dashboard", href: ROUTES.dashboard, icon: "LayoutDashboard" },
  { label: "Listing", href: ROUTES.listings, icon: "Building2" },
  { label: "Appointments", href: ROUTES.appointments, icon: "Calendar" },
  { label: "Messages", href: ROUTES.messages, icon: "MessageSquare" },
] as const;

export const SECONDARY_NAV_ITEMS = [
  { label: "Agents", href: ROUTES.agents, icon: "Users" },
  { label: "Notifications", href: ROUTES.notifications, icon: "Bell" },
  { label: "Settings", href: ROUTES.settings, icon: "Settings" },
] as const;

/** @deprecated Use MAIN_NAV_ITEMS */
export const NAV_ITEMS = MAIN_NAV_ITEMS;

export const SIDEBAR_WIDTH = {
  expanded: 260,
  collapsed: 72,
} as const;

export const BREADCRUMB_LABELS: Record<string, string> = {
  dashboard: "Dashboard",
  listings: "Listings",
  appointments: "Appointments",
  messages: "Messages",
  notifications: "Notifications",
  agents: "Agents",
  settings: "Settings",
};

export const LISTING_FILTERS = [
  "All",
  "For Sale",
  "For Rent",
  "Houses",
  "Apartments",
  "Villas",
] as const;

export const PROPERTY_STATUS_LABELS = {
  active: "Active",
  pending: "Pending",
  review: "Review",
  sold: "Sold",
  rented: "Rented",
} as const;

export const APPOINTMENT_STATUS_LABELS = {
  confirmed: "Confirmed",
  pending: "Pending",
  scheduled: "Scheduled",
  cancelled: "Cancelled",
} as const;

export const NOTIFICATION_CATEGORY_LABELS = {
  property: "Property",
  client: "Client",
  appointment: "Appointment",
  revenue: "Revenue",
} as const;
