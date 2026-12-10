import type {
  Agent,
  Appointment,
  CalendarMeta,
  Conversation,
  Message,
  Notification,
  Property,
} from "@/types";
import {
  AGENT_FIRST_NAMES,
  AGENT_LAST_NAMES,
  AGENT_ROLES,
  AMENITY_POOL,
  APPOINTMENT_STATUSES,
  APPOINTMENT_TYPES,
  AVATAR_GRADIENTS,
  CLIENT_NAMES,
  createRng,
  formatPrice,
  getInitials,
  intBetween,
  isoDaysAgo,
  isoOnJune,
  LISTING_TYPES,
  MESSAGE_TEMPLATES_AGENT,
  MESSAGE_TEMPLATES_CLIENT,
  NOTIFICATION_ACCENT,
  NOTIFICATION_CATEGORIES,
  NOTIFICATION_TEMPLATES,
  NYC_LOCATIONS,
  pick,
  pickWeighted,
  PROPERTY_ADJECTIVES,
  PROPERTY_IMAGES,
  PROPERTY_NOUNS,
  PROPERTY_STATUSES,
  PROPERTY_TYPES,
  roundTo,
} from "./mock-seed";

const FLAGSHIP_PROPERTIES: Property[] = [
  {
    id: "prop-1",
    title: "Romance Living Rooms",
    description:
      "A beautifully appointed luxury apartment in the heart of Midtown Manhattan. Featuring floor-to-ceiling windows, premium appliances, hardwood floors throughout, and a private balcony with city views.",
    address: {
      street: "32 W 32nd St",
      city: "New York",
      state: "NY",
      zip: "10001",
    },
    coordinates: { lat: 40.7484, lng: -73.9857 },
    type: "apartment",
    listingType: "rent",
    status: "active",
    price: 5_864,
    pricePerMonth: 5_864,
    images: [
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=900&q=80",
      "https://images.unsplash.com/photo-1567767292278-a4f21aa2d36e?w=200&q=70",
    ],
    thumbnail:
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=500&q=80",
    rating: 4.8,
    reviewCount: 24,
    beds: 3,
    baths: 3,
    sqft: 1_200,
    garage: 1,
    amenities: [...AMENITY_POOL.slice(0, 8)],
    agentId: "agent-1",
    views: 1_251,
    inquiries: 34,
    saves: 89,
    daysOnMarket: 18,
    featured: true,
    availableFrom: "2026-07-01",
    createdAt: "2026-05-15T10:00:00Z",
    updatedAt: "2026-06-08T14:30:00Z",
  },
  {
    id: "prop-2",
    title: "Villa Azure Estate",
    description:
      "Stunning estate apartment on Park Avenue with panoramic city views and designer finishes throughout.",
    address: {
      street: "14 Park Ave",
      city: "Manhattan",
      state: "NY",
      zip: "10016",
    },
    coordinates: { lat: 40.7459, lng: -73.9817 },
    type: "apartment",
    listingType: "sale",
    status: "pending",
    price: 1_200_000,
    images: [
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=500&q=80",
    ],
    thumbnail:
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=500&q=80",
    rating: 4.9,
    reviewCount: 18,
    beds: 5,
    baths: 4,
    sqft: 2_800,
    garage: 2,
    amenities: [...AMENITY_POOL.slice(0, 6)],
    agentId: "agent-2",
    views: 2_104,
    inquiries: 28,
    saves: 56,
    daysOnMarket: 24,
    featured: false,
    createdAt: "2026-05-01T09:00:00Z",
    updatedAt: "2026-06-07T11:00:00Z",
  },
  {
    id: "prop-3",
    title: "Sky Residency",
    description:
      "Expansive villa-style residence in Brooklyn with ocean views and premium outdoor living spaces.",
    address: {
      street: "88 Ocean Dr",
      city: "Brooklyn",
      state: "NY",
      zip: "11201",
    },
    coordinates: { lat: 40.6892, lng: -73.9442 },
    type: "villa",
    listingType: "sale",
    status: "review",
    price: 2_400_000,
    images: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=500&q=80",
    ],
    thumbnail:
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=500&q=80",
    rating: 4.7,
    reviewCount: 31,
    beds: 6,
    baths: 5,
    sqft: 3_600,
    garage: 3,
    amenities: [...AMENITY_POOL],
    agentId: "agent-3",
    views: 3_408,
    inquiries: 42,
    saves: 112,
    daysOnMarket: 12,
    featured: false,
    createdAt: "2026-05-20T08:00:00Z",
    updatedAt: "2026-06-09T16:00:00Z",
  },
  {
    id: "prop-4",
    title: "Harbor View Manor",
    description:
      "Waterfront manor with private dock access and panoramic harbor views on Staten Island.",
    address: {
      street: "1 Harbor Blvd",
      city: "Staten Island",
      state: "NY",
      zip: "10301",
    },
    coordinates: { lat: 40.6437, lng: -74.0737 },
    type: "house",
    listingType: "sale",
    status: "active",
    price: 4_800_000,
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=500&q=80",
    ],
    thumbnail:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=500&q=80",
    rating: 5.0,
    reviewCount: 4,
    beds: 7,
    baths: 6,
    sqft: 5_200,
    garage: 4,
    amenities: [...AMENITY_POOL],
    agentId: "agent-4",
    views: 987,
    inquiries: 19,
    saves: 45,
    daysOnMarket: 30,
    featured: true,
    createdAt: "2026-04-10T12:00:00Z",
    updatedAt: "2026-06-05T09:00:00Z",
  },
  {
    id: "prop-5",
    title: "Maple Studio Loft",
    description:
      "Compact studio loft in Queens with modern finishes and excellent transit access.",
    address: {
      street: "7 Maple St",
      city: "Queens",
      state: "NY",
      zip: "11101",
    },
    coordinates: { lat: 40.742, lng: -73.9535 },
    type: "studio",
    listingType: "rent",
    status: "active",
    price: 3_200,
    pricePerMonth: 3_200,
    images: [
      "https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=500&q=80",
    ],
    thumbnail:
      "https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=500&q=80",
    rating: 4.6,
    reviewCount: 9,
    beds: 1,
    baths: 1,
    sqft: 650,
    garage: 0,
    amenities: [...AMENITY_POOL.slice(4, 7)],
    agentId: "agent-1",
    views: 542,
    inquiries: 12,
    saves: 23,
    daysOnMarket: 8,
    featured: false,
    availableFrom: "2026-06-15",
    createdAt: "2026-06-01T10:00:00Z",
    updatedAt: "2026-06-09T08:00:00Z",
  },
  {
    id: "prop-6",
    title: "Riverside Penthouse",
    description:
      "Luxury penthouse overlooking the Hudson River with floor-to-ceiling windows and private terrace.",
    address: {
      street: "99 River St",
      city: "Hoboken",
      state: "NJ",
      zip: "07030",
    },
    coordinates: { lat: 40.7373, lng: -74.0324 },
    type: "apartment",
    listingType: "rent",
    status: "active",
    price: 7_500,
    pricePerMonth: 7_500,
    images: [
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=500&q=80",
    ],
    thumbnail:
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=500&q=80",
    rating: 4.8,
    reviewCount: 15,
    beds: 4,
    baths: 3,
    sqft: 2_100,
    garage: 2,
    amenities: [...AMENITY_POOL.slice(0, 7)],
    agentId: "agent-2",
    views: 876,
    inquiries: 21,
    saves: 67,
    daysOnMarket: 14,
    featured: false,
    availableFrom: "2026-07-15",
    createdAt: "2026-05-25T14:00:00Z",
    updatedAt: "2026-06-08T10:00:00Z",
  },
];

const FLAGSHIP_AGENTS: Agent[] = [
  {
    id: "agent-1",
    name: "Riyad Noor",
    email: "riyad.noor@aurexliving.com",
    phone: "+1 (212) 555-0101",
    role: "Senior Property Agent",
    initials: "RN",
    avatarGradient: "from-amber-300 to-amber-600",
    dealsCount: 14,
    volume: 2_400_000,
    satisfactionRate: 98,
    rank: 1,
    experienceYears: 5,
    bio: "Specialist in luxury Manhattan rentals and high-value sales.",
  },
  {
    id: "agent-2",
    name: "M. Mamun",
    email: "m.mamun@aurexliving.com",
    phone: "+1 (212) 555-0102",
    role: "Property Agent",
    initials: "MM",
    avatarGradient: "from-blue-300 to-blue-600",
    dealsCount: 11,
    volume: 1_900_000,
    satisfactionRate: 84,
    rank: 2,
    experienceYears: 4,
  },
  {
    id: "agent-3",
    name: "Sara Khan",
    email: "sara.khan@aurexliving.com",
    phone: "+1 (212) 555-0103",
    role: "Property Agent",
    initials: "SK",
    avatarGradient: "from-green-300 to-green-600",
    dealsCount: 9,
    volume: 1_500_000,
    satisfactionRate: 76,
    rank: 3,
    experienceYears: 3,
  },
  {
    id: "agent-4",
    name: "Jake Russo",
    email: "jake.russo@aurexliving.com",
    phone: "+1 (212) 555-0104",
    role: "Property Agent",
    initials: "JR",
    avatarGradient: "from-purple-300 to-purple-600",
    dealsCount: 7,
    volume: 1_100_000,
    satisfactionRate: 61,
    rank: 4,
    experienceYears: 2,
  },
  {
    id: "agent-5",
    name: "Lena Ahmed",
    email: "lena.ahmed@aurexliving.com",
    phone: "+1 (212) 555-0105",
    role: "Junior Agent",
    initials: "LA",
    avatarGradient: "from-rose-300 to-rose-600",
    dealsCount: 5,
    volume: 800_000,
    satisfactionRate: 48,
    rank: 5,
    experienceYears: 1,
  },
];

function slugifyEmail(name: string): string {
  return name
    .toLowerCase()
    .replace(/\./g, "")
    .replace(/\s+/g, ".");
}

export function generateAgents(count = 20): Agent[] {
  const agents = [...FLAGSHIP_AGENTS];
  const rng = createRng(42);

  for (let i = agents.length + 1; i <= count; i += 1) {
    const first = AGENT_FIRST_NAMES[i - 1] ?? pick(AGENT_FIRST_NAMES, rng);
    const last = AGENT_LAST_NAMES[i - 1] ?? pick(AGENT_LAST_NAMES, rng);
    const name = `${first} ${last}`;
    const dealsCount = intBetween(3, 12, rng);
    const volume = roundTo(dealsCount * intBetween(120_000, 220_000, rng), 10_000);
    const satisfactionRate = intBetween(45, 96, rng);

    agents.push({
      id: `agent-${i}`,
      name,
      email: `${slugifyEmail(name)}@aurexliving.com`,
      phone: `+1 (212) 555-${String(100 + i).padStart(4, "0")}`,
      role: pick(AGENT_ROLES, rng),
      initials: getInitials(name),
      avatarGradient: AVATAR_GRADIENTS[(i - 1) % AVATAR_GRADIENTS.length]!,
      dealsCount,
      volume,
      satisfactionRate,
      rank: i,
      experienceYears: intBetween(1, 8, rng),
      bio:
        i % 2 === 0
          ? `Focused on ${pick(["Manhattan", "Brooklyn", "Queens", "Hudson County"], rng)} ${pick(["sales", "rentals", "luxury listings"], rng)}.`
          : undefined,
    });
  }

  return agents.sort((a, b) => a.rank - b.rank);
}

function buildPropertyPrice(
  type: Property["type"],
  listingType: Property["listingType"],
  rng: () => number,
): number {
  if (listingType === "rent") {
    const base =
      type === "studio" ? 2_800 : type === "apartment" ? 5_500 : 8_500;
    return roundTo(base + intBetween(-800, 2_500, rng), 50);
  }

  const base =
    type === "studio"
      ? 650_000
      : type === "apartment"
        ? 1_100_000
        : type === "house"
          ? 2_800_000
          : 3_500_000;
  return roundTo(base + intBetween(-200_000, 900_000, rng), 5_000);
}

export function generateProperties(
  agents: Agent[],
  count = 50,
): Property[] {
  const properties = [...FLAGSHIP_PROPERTIES];
  const rng = createRng(101);
  const usedTitles = new Set(properties.map((property) => property.title));

  for (let i = properties.length + 1; i <= count; i += 1) {
    const location = NYC_LOCATIONS[(i - 1) % NYC_LOCATIONS.length]!;
    const type = pick(PROPERTY_TYPES, rng);
    const listingType = pickWeighted<typeof LISTING_TYPES[number]>(
      { rent: 0.45, sale: 0.55 },
      rng,
    );
    const status = pickWeighted<typeof PROPERTY_STATUSES[number]>(
      { active: 0.55, pending: 0.15, review: 0.1, sold: 0.1, rented: 0.1 },
      rng,
    );
    const price = buildPropertyPrice(type, listingType, rng);
    const imageId = PROPERTY_IMAGES[i % PROPERTY_IMAGES.length]!;

    let title = `${pick(PROPERTY_ADJECTIVES, rng)} ${pick(PROPERTY_NOUNS, rng)}`;
    while (usedTitles.has(title)) {
      title = `${pick(PROPERTY_ADJECTIVES, rng)} ${pick(PROPERTY_NOUNS, rng)}`;
    }
    usedTitles.add(title);

    const beds =
      type === "studio" ? 1 : type === "apartment" ? intBetween(1, 4, rng) : intBetween(3, 7, rng);
    const baths = Math.max(1, beds - intBetween(0, 1, rng));
    const sqft =
      type === "studio"
        ? intBetween(450, 750, rng)
        : type === "apartment"
          ? intBetween(850, 2_400, rng)
          : intBetween(2_200, 5_500, rng);
    const agent = agents[(i - 1) % agents.length]!;
    const amenityCount = intBetween(4, 8, rng);

    properties.push({
      id: `prop-${i}`,
      title,
      description: `Premium ${type} in ${location.city} featuring modern interiors, excellent natural light, and convenient access to transit and dining.`,
      address: {
        street: location.street,
        city: location.city,
        state: location.state,
        zip: location.zip,
      },
      coordinates: { lat: location.lat, lng: location.lng },
      type,
      listingType,
      status,
      price,
      pricePerMonth: listingType === "rent" ? price : undefined,
      images: [`https://images.unsplash.com/${imageId}?w=900&q=80`],
      thumbnail: `https://images.unsplash.com/${imageId}?w=500&q=80`,
      rating: roundTo(4.2 + rng() * 0.8, 0.1),
      reviewCount: intBetween(3, 48, rng),
      beds,
      baths,
      sqft,
      garage: type === "studio" ? 0 : intBetween(0, 3, rng),
      amenities: [...AMENITY_POOL].sort(() => rng() - 0.5).slice(0, amenityCount),
      agentId: agent.id,
      views: intBetween(180, 4_200, rng),
      inquiries: intBetween(4, 56, rng),
      saves: intBetween(8, 140, rng),
      daysOnMarket: intBetween(3, 45, rng),
      featured: i % 11 === 0,
      availableFrom:
        listingType === "rent" && status === "active"
          ? `2026-0${intBetween(6, 9, rng)}-${String(intBetween(1, 28, rng)).padStart(2, "0")}`
          : undefined,
      createdAt: isoDaysAgo(intBetween(5, 90, rng)),
      updatedAt: isoDaysAgo(intBetween(0, 14, rng)),
    });
  }

  return properties;
}

const APPOINTMENT_TIMES = [
  "9:00 AM",
  "10:00 AM",
  "11:30 AM",
  "1:00 PM",
  "2:00 PM",
  "3:30 PM",
  "4:00 PM",
];

export function generateAppointments(
  properties: Property[],
  agents: Agent[],
  count = 30,
): Appointment[] {
  const rng = createRng(303);
  const appointments: Appointment[] = [];

  for (let i = 1; i <= count; i += 1) {
    const property = properties[(i * 3) % properties.length]!;
    const agent = agents.find((entry) => entry.id === property.agentId) ?? agents[0]!;
    const type = pick(APPOINTMENT_TYPES, rng);
    const status = pickWeighted<typeof APPOINTMENT_STATUSES[number]>(
      { confirmed: 0.35, pending: 0.2, scheduled: 0.3, cancelled: 0.15 },
      rng,
    );
    const day = intBetween(1, 28, rng);
    const time = pick(APPOINTMENT_TIMES, rng);
    const clientName = CLIENT_NAMES[(i - 1) % CLIENT_NAMES.length]!;
    const typeLabel =
      type === "viewing"
        ? "Property Viewing"
        : type === "signing"
          ? "Contract Signing"
          : type === "inspection"
            ? "Inspection"
            : "Open House";

    appointments.push({
      id: `apt-${i}`,
      title: `${typeLabel} — ${property.title}`,
      type,
      propertyId: property.id,
      propertyTitle: property.title,
      date: `2026-06-${String(day).padStart(2, "0")}`,
      time,
      endTime: type === "open_house" ? "5:00 PM" : undefined,
      location: `${property.address.street}, ${property.address.city}`,
      agentId: agent.id,
      clientId: `client-${((i - 1) % CLIENT_NAMES.length) + 1}`,
      clientName,
      status,
      notes: i % 4 === 0 ? "Client requested early access." : undefined,
    });
  }

  return appointments.sort((a, b) => a.date.localeCompare(b.date));
}

export function buildAppointmentCalendarMeta(
  appointments: Appointment[],
): CalendarMeta {
  const juneDays = [
    ...new Set(
      appointments
        .filter((appointment) => appointment.date.startsWith("2026-06"))
        .map((appointment) => Number(appointment.date.split("-")[2])),
    ),
  ].sort((a, b) => a - b);

  return {
    month: "June",
    monthNumber: 6,
    year: 2026,
    daysInMonth: 30,
    startOffset: 1,
    today: 10,
    daysWithAppointments: juneDays,
    stats: {
      upcoming: appointments.filter(
        (appointment) => appointment.status !== "cancelled",
      ).length,
      pending: appointments.filter(
        (appointment) => appointment.status === "pending",
      ).length,
      thisMonth: appointments.filter((appointment) =>
        appointment.date.startsWith("2026-06"),
      ).length,
    },
  };
}

export function generateMessages(
  properties: Property[],
  agents: Agent[],
  messageCount = 100,
): { conversations: Conversation[]; messages: Message[] } {
  const rng = createRng(707);
  const conversationCount = 20;
  const messagesPerConversation = messageCount / conversationCount;
  const conversations: Conversation[] = [];
  const messages: Message[] = [];
  let messageId = 1;

  for (let i = 1; i <= conversationCount; i += 1) {
    const clientName = CLIENT_NAMES[i - 1]!;
    const property = properties[(i * 2) % properties.length]!;
    const agent =
      agents.find((entry) => entry.id === property.agentId) ?? agents[0]!;
    const convId = `conv-${i}`;
    const convMessages: Message[] = [];

    for (let j = 0; j < messagesPerConversation; j += 1) {
      const fromClient = j % 2 === 0;
      const template = fromClient
        ? pick(MESSAGE_TEMPLATES_CLIENT, rng)
        : pick(MESSAGE_TEMPLATES_AGENT, rng);
      const content = template.replaceAll("{property}", property.title);
      const hour = 8 + Math.floor(j / 2);
      const minute = (j * 7) % 60;

      convMessages.push({
        id: `msg-${messageId}`,
        conversationId: convId,
        senderId: fromClient ? `client-${i}` : agent.id,
        senderName: fromClient ? clientName : agent.name,
        content,
        timestamp: isoOnJune(intBetween(1, 10, rng), hour, minute),
        read: j < messagesPerConversation - (i <= 3 ? 2 : 0),
        type: "text",
      });
      messageId += 1;
    }

    const lastMessage = convMessages[convMessages.length - 1]!;
    const unreadCount =
      i === 1 ? 2 : i === 2 ? 1 : convMessages.some((msg) => !msg.read) && i <= 4 ? 1 : 0;

    conversations.push({
      id: convId,
      participant: {
        id: `client-${i}`,
        name: clientName,
        initials: getInitials(clientName),
        avatarGradient: AVATAR_GRADIENTS[(i - 1) % AVATAR_GRADIENTS.length]!,
        isOnline: i <= 3,
        role: "client",
      },
      propertyId: i % 3 !== 0 ? property.id : undefined,
      propertyTitle: i % 3 !== 0 ? property.title : undefined,
      propertyPrice:
        i % 3 !== 0 ? formatPrice(property.listingType, property.price) : undefined,
      lastMessage: lastMessage.content.slice(0, 72),
      lastMessageAt: lastMessage.timestamp,
      unreadCount,
      isTyping: i === 1,
    });

    messages.push(...convMessages);
  }

  return {
    conversations: conversations.sort(
      (a, b) =>
        new Date(b.lastMessageAt).getTime() -
        new Date(a.lastMessageAt).getTime(),
    ),
    messages,
  };
}

function fillNotificationTemplate(
  template: string,
  context: Record<string, string>,
): string {
  return Object.entries(context).reduce(
    (text, [key, value]) => text.replaceAll(`{${key}}`, value),
    template,
  );
}

export function generateNotifications(
  properties: Property[],
  count = 40,
): Notification[] {
  const rng = createRng(909);
  const notifications: Notification[] = [];

  for (let i = 1; i <= count; i += 1) {
    const category = NOTIFICATION_CATEGORIES[(i - 1) % NOTIFICATION_CATEGORIES.length]!;
    const templates = NOTIFICATION_TEMPLATES[category];
    const template = templates[i % templates.length]!;
    const property = properties[(i * 5) % properties.length]!;
    const client = CLIENT_NAMES[(i - 1) % CLIENT_NAMES.length]!;
    const amount =
      property.listingType === "sale"
        ? formatPrice("sale", property.price)
        : `$${intBetween(4, 12, rng)},${intBetween(100, 900, rng)}`;

    const context = {
      property: property.title,
      client,
      snippet: `Interested in ${property.title} — can we tour this week?`,
      views: String(intBetween(8, 64, rng)),
      time: pick(APPOINTMENT_TIMES, rng),
      date: `June ${intBetween(11, 24, rng)}`,
      amount,
    };

    notifications.push({
      id: `notif-${i}`,
      title: fillNotificationTemplate(template.title, context),
      description: fillNotificationTemplate(template.description, context),
      category,
      read: i > 12,
      createdAt: isoDaysAgo(intBetween(0, 14, rng), intBetween(7, 20, rng)),
      propertyId: category === "property" || i % 2 === 0 ? property.id : undefined,
      link:
        category === "client"
          ? "/messages"
          : category === "appointment"
            ? "/appointments"
            : undefined,
      accentColor: NOTIFICATION_ACCENT[category],
    });
  }

  return notifications.sort(
    (a, b) =>
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
}
