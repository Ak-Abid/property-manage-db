import type {
  AppointmentStatus,
  AppointmentType,
  ListingType,
  NotificationCategory,
  PropertyStatus,
  PropertyType,
} from "@/types";

/** Deterministic PRNG for reproducible mock data */
export function createRng(seed: number) {
  let state = seed;
  return () => {
    state = (state * 16_807) % 2_147_483_647;
    return (state - 1) / 2_147_483_646;
  };
}

export function pick<T>(items: readonly T[], rng: () => number): T {
  return items[Math.floor(rng() * items.length)]!;
}

export function pickWeighted<T extends string>(
  weights: Record<T, number>,
  rng: () => number,
): T {
  const entries = Object.entries(weights) as [T, number][];
  const total = entries.reduce((sum, [, weight]) => sum + weight, 0);
  let roll = rng() * total;
  for (const [key, weight] of entries) {
    roll -= weight;
    if (roll <= 0) return key;
  }
  return entries[entries.length - 1]![0];
}

export function intBetween(min: number, max: number, rng: () => number): number {
  return Math.floor(rng() * (max - min + 1)) + min;
}

export function roundTo(value: number, step: number): number {
  return Math.round(value / step) * step;
}

export const AMENITY_POOL = [
  { id: "pool", label: "Pool", icon: "🏊" },
  { id: "gym", label: "Gym", icon: "🏋️" },
  { id: "security", label: "24/7 Security", icon: "🔒" },
  { id: "parking", label: "Parking", icon: "🅿️" },
  { id: "wifi", label: "High-Speed Wi-Fi", icon: "📶" },
  { id: "pets", label: "Pet Friendly", icon: "🐾" },
  { id: "garden", label: "Rooftop Garden", icon: "🌿" },
  { id: "storage", label: "Storage Unit", icon: "📦" },
  { id: "concierge", label: "Concierge", icon: "🛎️" },
  { id: "laundry", label: "In-Unit Laundry", icon: "🧺" },
] as const;

export const AVATAR_GRADIENTS = [
  "from-amber-300 to-amber-600",
  "from-blue-300 to-blue-600",
  "from-green-300 to-green-600",
  "from-purple-300 to-purple-600",
  "from-rose-300 to-rose-600",
  "from-cyan-300 to-cyan-600",
  "from-indigo-300 to-indigo-600",
  "from-orange-300 to-orange-600",
  "from-teal-300 to-teal-600",
  "from-pink-300 to-pink-600",
] as const;

export const AGENT_ROLES = [
  "Senior Property Agent",
  "Property Agent",
  "Leasing Specialist",
  "Luxury Sales Advisor",
  "Junior Agent",
  "Commercial Broker",
] as const;

export const AGENT_FIRST_NAMES = [
  "Riyad",
  "Mamun",
  "Sara",
  "Jake",
  "Lena",
  "Olivia",
  "Marcus",
  "Priya",
  "Daniel",
  "Elena",
  "Noah",
  "Amira",
  "Lucas",
  "Chloe",
  "Ethan",
  "Nadia",
  "Ryan",
  "Sophie",
  "Andre",
  "Maya",
] as const;

export const AGENT_LAST_NAMES = [
  "Noor",
  "Mamun",
  "Khan",
  "Russo",
  "Ahmed",
  "Bennett",
  "Chen",
  "Patel",
  "Foster",
  "Rossi",
  "Kim",
  "Hassan",
  "Brooks",
  "Nguyen",
  "Walsh",
  "Ibrahim",
  "Cooper",
  "Laurent",
  "Silva",
  "Torres",
] as const;

export const CLIENT_NAMES = [
  "James R.",
  "Sara T.",
  "David M.",
  "Open event",
  "Alice L.",
  "Michael T.",
  "Sarah K.",
  "Robert H.",
  "Emily W.",
  "Carlos V.",
  "Jennifer P.",
  "Thomas B.",
  "Rachel G.",
  "Kevin L.",
  "Nina S.",
  "Brian O.",
  "Laura F.",
  "Chris D.",
  "Hannah M.",
  "George A.",
  "Diana C.",
  "Patrick N.",
  "Victoria E.",
  "Samuel J.",
  "Grace H.",
] as const;

export const NYC_LOCATIONS = [
  { street: "32 W 32nd St", city: "New York", state: "NY", zip: "10001", lat: 40.7484, lng: -73.9857 },
  { street: "14 Park Ave", city: "Manhattan", state: "NY", zip: "10016", lat: 40.7459, lng: -73.9817 },
  { street: "88 Ocean Dr", city: "Brooklyn", state: "NY", zip: "11201", lat: 40.6892, lng: -73.9442 },
  { street: "1 Harbor Blvd", city: "Staten Island", state: "NY", zip: "10301", lat: 40.6437, lng: -74.0737 },
  { street: "7 Maple St", city: "Queens", state: "NY", zip: "11101", lat: 40.742, lng: -73.9535 },
  { street: "99 River St", city: "Hoboken", state: "NJ", zip: "07030", lat: 40.7373, lng: -74.0324 },
  { street: "220 Lafayette St", city: "SoHo", state: "NY", zip: "10012", lat: 40.7225, lng: -73.998 },
  { street: "415 Greenwich St", city: "Tribeca", state: "NY", zip: "10013", lat: 40.7213, lng: -74.0098 },
  { street: "18 Berry St", city: "Williamsburg", state: "NY", zip: "11211", lat: 40.7218, lng: -73.9575 },
  { street: "55 Water St", city: "DUMBO", state: "NY", zip: "11201", lat: 40.7033, lng: -73.9872 },
  { street: "800 Madison Ave", city: "Upper East Side", state: "NY", zip: "10065", lat: 40.7736, lng: -73.966 },
  { street: "150 W 56th St", city: "Midtown", state: "NY", zip: "10019", lat: 40.7645, lng: -73.9787 },
  { street: "45-10 Center Blvd", city: "Long Island City", state: "NY", zip: "11101", lat: 40.7458, lng: -73.9562 },
  { street: "12 City Point", city: "Brooklyn", state: "NY", zip: "11201", lat: 40.6918, lng: -73.983 },
  { street: "301 W 115th St", city: "Harlem", state: "NY", zip: "10026", lat: 40.8025, lng: -73.9558 },
  { street: "77 Hudson St", city: "Jersey City", state: "NJ", zip: "07302", lat: 40.7168, lng: -74.0431 },
  { street: "600 Bergen St", city: "Park Slope", state: "NY", zip: "11215", lat: 40.6792, lng: -73.9776 },
  { street: "210 E 65th St", city: "Lenox Hill", state: "NY", zip: "10065", lat: 40.7654, lng: -73.9632 },
  { street: "9 Bond St", city: "NoHo", state: "NY", zip: "10012", lat: 40.7263, lng: -73.9927 },
  { street: "340 E 74th St", city: "Yorkville", state: "NY", zip: "10021", lat: 40.7698, lng: -73.9551 },
] as const;

export const PROPERTY_ADJECTIVES = [
  "Harbor",
  "Skyline",
  "Parkview",
  "Riverside",
  "Madison",
  "Chelsea",
  "Hudson",
  "Lexington",
  "Grand",
  "Sterling",
  "Aurora",
  "Beacon",
  "Crown",
  "Elmwood",
  "Fairview",
] as const;

export const PROPERTY_NOUNS = [
  "Residences",
  "Loft",
  "Terrace",
  "Manor",
  "Penthouse",
  "Estates",
  "Collection",
  "Suites",
  "Townhome",
  "Villa",
] as const;

export const PROPERTY_IMAGES = [
  "photo-1570129477492-45c003edd2be",
  "photo-1568605114967-8130f3a36994",
  "photo-1564013799919-ab600027ffc6",
  "photo-1512917774080-9991f1c4c750",
  "photo-1583608205776-bfd35f0d9f83",
  "photo-1613977257363-707ba9348227",
  "photo-1600596542815-ffad4c1539a9",
  "photo-1600585154340-be6161a56a0c",
  "photo-1600607687939-ce8a6c25118c",
  "photo-1600566753190-17f0baa5a6c3",
  "photo-1600047509807-ba8f99d2cd7a",
  "photo-1600210492486-724fe5c67fb0",
  "photo-1567767292278-a4f21aa2d36e",
  "photo-1556909114-f6e7ad7d3136",
  "photo-1502672260266-1c1ef2d93688",
] as const;

export const PROPERTY_TYPES: PropertyType[] = [
  "apartment",
  "house",
  "villa",
  "studio",
];

export const LISTING_TYPES: ListingType[] = ["sale", "rent"];

export const PROPERTY_STATUSES: PropertyStatus[] = [
  "active",
  "pending",
  "review",
  "sold",
  "rented",
];

export const APPOINTMENT_TYPES: AppointmentType[] = [
  "viewing",
  "signing",
  "inspection",
  "open_house",
];

export const APPOINTMENT_STATUSES: AppointmentStatus[] = [
  "confirmed",
  "pending",
  "scheduled",
  "cancelled",
];

export const NOTIFICATION_CATEGORIES: NotificationCategory[] = [
  "property",
  "client",
  "appointment",
  "revenue",
];

export const NOTIFICATION_ACCENT: Record<
  NotificationCategory,
  "black" | "gold" | "blue" | "amber" | "green" | "purple"
> = {
  property: "black",
  client: "blue",
  appointment: "purple",
  revenue: "gold",
};

export const MESSAGE_TEMPLATES_CLIENT = [
  "Hi! I'm interested in {property}. Is it still available?",
  "Could you share more photos of {property}?",
  "What's the earliest move-in date for {property}?",
  "Are you available this week for a viewing of {property}?",
  "I'd like to schedule a tour for {property}.",
  "Is the price negotiable on {property}?",
  "Does {property} allow pets?",
  "Can we discuss lease terms for {property}?",
  "I submitted an application for {property}. Any updates?",
  "Thank you for the tour of {property} yesterday!",
] as const;

export const MESSAGE_TEMPLATES_AGENT = [
  "Absolutely — {property} is available. I can send the full listing packet.",
  "Happy to help! {property} has excellent transit access and premium finishes.",
  "I have openings Tuesday and Thursday for a private showing.",
  "The owner is reviewing offers this week. Would you like to submit one?",
  "I've attached the floor plan and amenity list for {property}.",
  "Great news — your viewing for {property} is confirmed.",
  "Let me check with the landlord and get back to you within the hour.",
  "The application for {property} has been received and is under review.",
] as const;

export const NOTIFICATION_TEMPLATES: Record<
  NotificationCategory,
  { title: string; description: string }[]
> = {
  property: [
    {
      title: "New listing published",
      description: "{property} is now live on the marketplace.",
    },
    {
      title: "Listing performance update",
      description: "{property} received {views} new views this week.",
    },
    {
      title: "Document verified",
      description: "Title documents for {property} have been approved.",
    },
    {
      title: "Price adjustment approved",
      description: "The asking price for {property} was updated.",
    },
  ],
  client: [
    {
      title: "Message from {client}",
      description: '"{snippet}"',
    },
    {
      title: "New client inquiry",
      description: "{client} requested information about {property}.",
    },
    {
      title: "Application submitted",
      description: "{client} applied for {property}.",
    },
    {
      title: "Client follow-up due",
      description: "Reach out to {client} regarding {property}.",
    },
  ],
  appointment: [
    {
      title: "New appointment booked",
      description: "{client} scheduled a viewing for {property}.",
    },
    {
      title: "Upcoming inspection reminder",
      description: "{property} inspection is scheduled for today at {time}.",
    },
    {
      title: "Viewing rescheduled",
      description: "{client} moved their {property} viewing to {date}.",
    },
    {
      title: "Open house starting soon",
      description: "{property} open house begins at {time}.",
    },
  ],
  revenue: [
    {
      title: "New offer received — {amount}",
      description: "A buyer submitted an offer on {property}.",
    },
    {
      title: "Monthly revenue target reached",
      description: "Portfolio closed {amount} in deals this month.",
    },
    {
      title: "Lease signed",
      description: "{client} signed the lease for {property}.",
    },
    {
      title: "Commission processed",
      description: "Payment of {amount} has been deposited.",
    },
  ],
};

export function formatPrice(
  listingType: ListingType,
  price: number,
): string {
  if (listingType === "rent") {
    return `$${price.toLocaleString()}/mo`;
  }
  if (price >= 1_000_000) {
    return `$${(price / 1_000_000).toFixed(2)}M`;
  }
  return `$${Math.round(price / 1_000)}k`;
}

export function getInitials(name: string): string {
  return name
    .replace(/\./g, "")
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function isoDaysAgo(days: number, hour = 10, minute = 0): string {
  const date = new Date("2026-06-10T12:00:00Z");
  date.setUTCDate(date.getUTCDate() - days);
  date.setUTCHours(hour, minute, 0, 0);
  return date.toISOString();
}

export function isoOnJune(day: number, hour = 10, minute = 0): string {
  return `2026-06-${String(day).padStart(2, "0")}T${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}:00Z`;
}
