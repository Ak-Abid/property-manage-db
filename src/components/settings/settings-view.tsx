'use client';

import { Check, Monitor, Moon, RotateCcw, Settings, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

import { StaggerChildren, StaggerItem } from '@/components/motion';
import {
	SettingsField,
	SettingsSelect,
} from '@/components/settings/settings-field';
import { SettingsSection } from '@/components/settings/settings-section';
import { SettingsToggleRow } from '@/components/settings/settings-toggle-row';
import { PageHeader } from '@/components/shared/page-header';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import {
	LANGUAGE_OPTIONS,
	THEME_OPTIONS,
	TIMEZONE_OPTIONS,
} from '@/lib/settings-utils';
import { cn } from '@/lib/utils';
import type { ThemePreference, UserSettings } from '@/types';

interface SettingsViewProps {
	initialSettings: UserSettings;
}

const THEME_ICONS = {
	light: Sun,
	dark: Moon,
	system: Monitor,
} as const;

export function SettingsView({ initialSettings }: SettingsViewProps) {
	const { setTheme } = useTheme();
	const [settings, setSettings] = useState(initialSettings);
	const [saved, setSaved] = useState(false);
	const [isDirty, setIsDirty] = useState(false);

	useEffect(() => {
		if (!saved) return;
		const timer = window.setTimeout(() => setSaved(false), 2500);
		return () => window.clearTimeout(timer);
	}, [saved]);

	const updateSettings = <K extends keyof UserSettings>(
		key: K,
		value: UserSettings[K]
	) => {
		setSettings((current) => ({ ...current, [key]: value }));
		setIsDirty(true);
		setSaved(false);
	};

	const updateProfile = (
		field: keyof UserSettings['profile'],
		value: string
	) => {
		setSettings((current) => ({
			...current,
			profile: { ...current.profile, [field]: value },
		}));
		setIsDirty(true);
		setSaved(false);
	};

	const handleThemeChange = (theme: ThemePreference) => {
		updateSettings('theme', theme);
		setTheme(theme);
	};

	const handleSave = () => {
		setIsDirty(false);
		setSaved(true);
	};

	const handleReset = () => {
		setSettings(initialSettings);
		setTheme(initialSettings.theme);
		setIsDirty(false);
		setSaved(false);
	};

	const { profile } = settings;

	return (
		<StaggerChildren className="mx-auto max-w-5xl space-y-5">
			<StaggerItem>
				<PageHeader
					headingLevel="h1"
					title="Settings"
					description="Manage your profile, notifications, and application preferences"
					icon={
						<div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-brand-primary text-white">
							<Settings className="size-5 dark:text-black" aria-hidden />
						</div>
					}
					actions={
						<div className="flex items-center gap-2">
							{saved && (
								<Badge
									variant="secondary"
									className="rounded-pill bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400"
								>
									<Check className="mr-1 size-3" aria-hidden />
									Saved
								</Badge>
							)}
							<Button
								variant="outline"
								className="rounded-pill"
								onClick={handleReset}
								disabled={!isDirty}
							>
								<RotateCcw className="size-4" />
								Reset
							</Button>
							<Button
								className="rounded-pill"
								onClick={handleSave}
								disabled={!isDirty}
							>
								Save changes
							</Button>
						</div>
					}
				/>
			</StaggerItem>

			<StaggerItem>
				<div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
					<div className="space-y-4 lg:col-span-2">
						<SettingsSection
							title="Profile"
							description="Your public information visible to clients and team members"
						>
							<div className="flex flex-col gap-4 sm:flex-row sm:items-center">
								<Avatar className="size-16 ring-2 ring-brand-border/60 ring-offset-2 ring-offset-card">
									<AvatarFallback
										className={cn(
											'bg-gradient-to-br text-lg font-bold text-white',
											profile.avatarGradient
										)}
									>
										{profile.initials}
									</AvatarFallback>
								</Avatar>
								<div className="flex-1 space-y-1">
									<p className="text-sm font-semibold">{profile.name}</p>
									<p className="text-xs text-muted-foreground">
										{profile.role}
									</p>
									<Badge
										variant="secondary"
										className="mt-1 rounded-pill text-[10px]"
									>
										Active account
									</Badge>
								</div>
								<Button variant="outline" size="sm" className="rounded-pill">
									Change photo
								</Button>
							</div>

							<Separator />

							<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
								<SettingsField
									id="profile-name"
									label="Full name"
									value={profile.name}
									onChange={(value) => updateProfile('name', value)}
								/>
								<SettingsField
									id="profile-email"
									label="Email address"
									type="email"
									value={profile.email}
									onChange={(value) => updateProfile('email', value)}
								/>
							</div>

							<SettingsField
								id="profile-role"
								label="Role"
								description="Contact your administrator to change your role"
								value={profile.role}
								readOnly
							/>
						</SettingsSection>

						<SettingsSection
							title="Notifications"
							description="Choose how you want to be notified about activity"
						>
							<SettingsToggleRow
								id="email-notifications"
								label="Email notifications"
								description="Receive summaries and important updates by email"
								checked={settings.emailNotifications}
								onCheckedChange={(checked) =>
									updateSettings('emailNotifications', checked)
								}
							/>
							<Separator />
							<SettingsToggleRow
								id="push-notifications"
								label="Push notifications"
								description="Get real-time alerts in your browser"
								checked={settings.pushNotifications}
								onCheckedChange={(checked) =>
									updateSettings('pushNotifications', checked)
								}
							/>
							<Separator />
							<SettingsToggleRow
								id="appointment-reminders"
								label="Appointment reminders"
								description="Reminders 24 hours and 1 hour before scheduled visits"
								checked={settings.appointmentReminders}
								onCheckedChange={(checked) =>
									updateSettings('appointmentReminders', checked)
								}
							/>
							<Separator />
							<SettingsToggleRow
								id="marketing-emails"
								label="Marketing emails"
								description="Product updates, tips, and promotional content"
								checked={settings.marketingEmails}
								onCheckedChange={(checked) =>
									updateSettings('marketingEmails', checked)
								}
							/>
						</SettingsSection>
					</div>

					<div className="space-y-4">
						<SettingsSection
							title="Appearance"
							description="Customize how Aurex Living looks on your device"
						>
							<fieldset>
								<legend className="sr-only">Theme preference</legend>
								<div className="grid grid-cols-1 gap-2">
									{THEME_OPTIONS.map((option) => {
										const Icon = THEME_ICONS[option.value];
										const isActive = settings.theme === option.value;

										return (
											<button
												key={option.value}
												type="button"
												aria-pressed={isActive}
												onClick={() => handleThemeChange(option.value)}
												className={cn(
													'flex items-center gap-3 rounded-xl border px-3 py-2.5 text-left text-sm font-medium transition-colors',
													isActive
														? 'border-brand-primary bg-brand-primary/5 text-brand-primary'
														: 'border-brand-border text-muted-foreground hover:bg-brand-tag'
												)}
											>
												<Icon className="size-4 shrink-0" aria-hidden />
												<span className="flex-1">{option.label}</span>
												{isActive && (
													<Check
														className="size-4 text-brand-primary"
														aria-hidden
													/>
												)}
											</button>
										);
									})}
								</div>
							</fieldset>
						</SettingsSection>

						<SettingsSection
							title="Regional"
							description="Language and timezone for dates and schedules"
						>
							<SettingsSelect
								id="language"
								label="Language"
								value={settings.language}
								onChange={(value) => updateSettings('language', value)}
								options={LANGUAGE_OPTIONS}
							/>
							<SettingsSelect
								id="timezone"
								label="Timezone"
								value={settings.timezone}
								onChange={(value) => updateSettings('timezone', value)}
								options={TIMEZONE_OPTIONS}
							/>
						</SettingsSection>

						<SettingsSection
							title="Security"
							description="Account security and session management"
						>
							<div className="space-y-3">
								<Button
									variant="outline"
									className="w-full justify-start rounded-xl"
								>
									Change password
								</Button>
								<Button
									variant="outline"
									className="w-full justify-start rounded-xl"
								>
									Two-factor authentication
								</Button>
								<p className="text-[10px] text-muted-foreground">
									Last sign-in: Today at 9:14 AM · New York
								</p>
							</div>
						</SettingsSection>
					</div>
				</div>
			</StaggerItem>
		</StaggerChildren>
	);
}
