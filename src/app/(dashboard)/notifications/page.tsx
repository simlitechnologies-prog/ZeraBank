"use client";

import { useState } from "react";
import {
  Bell, ArrowLeftRight, Send, Megaphone, ShieldAlert, Landmark, Settings2, CheckCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { mockNotifications } from "@/data/mock-notifications";
import { formatDate, cn } from "@/lib/utils";
import type { NotificationType } from "@/types";

const ICONS: Record<NotificationType, typeof Bell> = {
  transaction: ArrowLeftRight,
  transfer: Send,
  promotion: Megaphone,
  security: ShieldAlert,
  loan: Landmark,
  system: Settings2,
};

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(mockNotifications.slice(0, 30));
  const [filter, setFilter] = useState<"all" | "unread">("all");

  const visible = filter === "unread" ? notifications.filter((n) => !n.isRead) : notifications;

  function markAllRead() {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-primary">Notifications</h1>
          <p className="text-sm text-text-muted">{notifications.filter((n) => !n.isRead).length} unread</p>
        </div>
        <div className="flex gap-2">
          <div className="flex rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white p-1">
            {(["all", "unread"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={cn(
                  "rounded-[var(--radius-sm)] px-3.5 py-1.5 text-sm font-medium capitalize",
                  filter === f ? "bg-primary text-white" : "text-text-muted"
                )}
              >
                {f}
              </button>
            ))}
          </div>
          <Button variant="outline" size="sm" onClick={markAllRead}>
            <CheckCheck className="size-4" /> Mark all read
          </Button>
        </div>
      </div>

      <Card>
        <CardContent className="p-0">
          {visible.length === 0 ? (
            <p className="p-10 text-center text-sm text-text-muted">No notifications here.</p>
          ) : (
            visible.map((n) => {
              const Icon = ICONS[n.type];
              return (
                <div
                  key={n.id}
                  className={cn(
                    "flex gap-3.5 border-b border-[var(--color-border)] p-5 last:border-0",
                    !n.isRead && "bg-secondary/5"
                  )}
                >
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary/10 text-secondary">
                    <Icon className="size-4" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-sm font-bold text-primary">{n.title}</p>
                      {!n.isRead && <span className="size-2 shrink-0 rounded-full bg-secondary" />}
                    </div>
                    <p className="mt-0.5 text-sm text-text-muted">{n.message}</p>
                    <p className="mt-1 text-xs text-text-subtle">{formatDate(n.createdAt)}</p>
                  </div>
                </div>
              );
            })
          )}
        </CardContent>
      </Card>
    </div>
  );
}
