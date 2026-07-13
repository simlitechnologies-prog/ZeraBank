"use client";

import { useState } from "react";
import { User, Shield, Bell, Sliders } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { FormField } from "@/components/forms/form-field";
import { currentUser } from "@/data/mock-users";
import { cn } from "@/lib/utils";

const TABS = [
  { key: "profile", label: "Profile", icon: User },
  { key: "security", label: "Security", icon: Shield },
  { key: "notifications", label: "Notifications", icon: Bell },
  { key: "preferences", label: "Preferences", icon: Sliders },
] as const;

function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      onClick={() => onChange(!checked)}
      className={cn("relative h-6 w-11 rounded-full transition-colors", checked ? "bg-secondary" : "bg-bg-subtle")}
      aria-pressed={checked}
    >
      <span className={cn("absolute top-0.5 size-5 rounded-full bg-white shadow transition-transform", checked ? "translate-x-5" : "translate-x-0.5")} />
    </button>
  );
}

export default function SettingsPage() {
  const [tab, setTab] = useState<typeof TABS[number]["key"]>("profile");
  const [twoFA, setTwoFA] = useState(currentUser.twoFactorEnabled);
  const [emailNotif, setEmailNotif] = useState(true);
  const [smsNotif, setSmsNotif] = useState(false);
  const [pushNotif, setPushNotif] = useState(true);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-primary">Settings</h1>
        <p className="text-sm text-text-muted">Manage your profile, security, and preferences.</p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
        <div className="flex gap-2 lg:flex-col">
          {TABS.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={cn(
                "flex items-center gap-2.5 rounded-[var(--radius-md)] px-4 py-2.5 text-sm font-medium",
                tab === t.key ? "bg-primary text-white" : "text-text-muted hover:bg-bg-muted"
              )}
            >
              <t.icon className="size-4" /> {t.label}
            </button>
          ))}
        </div>

        <Card className="lg:col-span-3">
          <CardContent className="p-6">
            {tab === "profile" && (
              <div className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <FormField label="First name" htmlFor="firstName">
                    <Input id="firstName" defaultValue={currentUser.firstName} />
                  </FormField>
                  <FormField label="Last name" htmlFor="lastName">
                    <Input id="lastName" defaultValue={currentUser.lastName} />
                  </FormField>
                </div>
                <FormField label="Email address" htmlFor="email">
                  <Input id="email" defaultValue={currentUser.email} />
                </FormField>
                <FormField label="Phone number" htmlFor="phone">
                  <Input id="phone" defaultValue={currentUser.phone} />
                </FormField>
                <Button>Save Changes</Button>
              </div>
            )}

            {tab === "security" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between rounded-[var(--radius-md)] bg-bg-muted p-4">
                  <div>
                    <p className="font-semibold text-primary">Two-Factor Authentication</p>
                    <p className="text-sm text-text-muted">Add an extra layer of security to your account.</p>
                  </div>
                  <Toggle checked={twoFA} onChange={setTwoFA} />
                </div>
                <div className="space-y-4">
                  <FormField label="Current password" htmlFor="currentPassword">
                    <Input id="currentPassword" type="password" placeholder="••••••••" />
                  </FormField>
                  <FormField label="New password" htmlFor="newPassword">
                    <Input id="newPassword" type="password" placeholder="••••••••" />
                  </FormField>
                  <Button>Update Password</Button>
                </div>
              </div>
            )}

            {tab === "notifications" && (
              <div className="space-y-4">
                {[
                  { label: "Email notifications", checked: emailNotif, onChange: setEmailNotif },
                  { label: "SMS notifications", checked: smsNotif, onChange: setSmsNotif },
                  { label: "Push notifications", checked: pushNotif, onChange: setPushNotif },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between rounded-[var(--radius-md)] bg-bg-muted p-4">
                    <p className="font-medium text-primary">{item.label}</p>
                    <Toggle checked={item.checked} onChange={item.onChange} />
                  </div>
                ))}
              </div>
            )}

            {tab === "preferences" && (
              <div className="space-y-5">
                <FormField label="Language" htmlFor="language">
                  <select id="language" className="h-11 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white px-3.5 text-sm text-primary focus:border-secondary focus:outline-none">
                    <option>English</option>
                    <option>French</option>
                    <option>Twi</option>
                  </select>
                </FormField>
                <FormField label="Currency" htmlFor="currency">
                  <select id="currency" className="h-11 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white px-3.5 text-sm text-primary focus:border-secondary focus:outline-none">
                    <option>GHS — Ghanaian Cedi</option>
                    <option>USD — US Dollar</option>
                    <option>EUR — Euro</option>
                  </select>
                </FormField>
                <Button>Save Preferences</Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
