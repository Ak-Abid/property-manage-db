import type { Metadata } from "next";

import { SettingsView } from "@/components/settings";
import { defaultSettings } from "@/data";

export const metadata: Metadata = {
  title: "Settings",
  description: "Account preferences and application settings",
};

export default function SettingsPage() {
  return <SettingsView initialSettings={defaultSettings} />;
}
