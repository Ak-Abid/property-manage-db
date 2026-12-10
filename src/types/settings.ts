export type ThemePreference = "light" | "dark" | "system";

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  initials: string;
  avatarGradient: string;
  role: string;
}

export interface UserSettings {
  profile: UserProfile;
  theme: ThemePreference;
  emailNotifications: boolean;
  pushNotifications: boolean;
  appointmentReminders: boolean;
  marketingEmails: boolean;
  language: string;
  timezone: string;
}
