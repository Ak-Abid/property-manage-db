import type { UserSettings } from "@/types";

export const defaultSettings: UserSettings = {
  profile: {
    id: "user-1",
    name: "Riyad Noor",
    email: "riyad.noor@aurexliving.com",
    initials: "RN",
    avatarGradient: "from-amber-300 to-amber-600",
    role: "Senior Property Agent",
  },
  theme: "system",
  emailNotifications: true,
  pushNotifications: true,
  appointmentReminders: true,
  marketingEmails: false,
  language: "en-US",
  timezone: "America/New_York",
};
