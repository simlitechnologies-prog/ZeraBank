"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Search, Bell } from "lucide-react";
import { useUIStore } from "@/hooks/use-ui-store";
import { currentUser } from "@/data/mock-users";
import { unreadCount } from "@/data/mock-notifications";
import { getInitials } from "@/lib/utils";

export function Topbar() {
  const { setMobileSidebarOpen } = useUIStore();
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-[var(--color-border)] bg-white/80 px-5 py-4 backdrop-blur lg:px-8">
      <div className="flex items-center gap-4">
        <button className="text-primary lg:hidden" onClick={() => setMobileSidebarOpen(true)} aria-label="Open menu">
          <Menu className="size-5" />
        </button>
        <div className="relative hidden sm:block">
          <Search className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-text-subtle" />
          <input
            type="search"
            placeholder="Search transactions, cards, beneficiaries..."
            className="w-72 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-bg-muted py-2.5 pl-10 pr-4 text-sm focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Link
          href="/notifications"
          className="relative flex size-10 items-center justify-center rounded-full text-text-muted hover:bg-bg-muted"
          aria-label="Notifications"
        >
          <Bell className="size-5" />
          {unreadCount > 0 && (
            <span className="absolute right-1.5 top-1.5 flex size-2 rounded-full bg-danger" />
          )}
        </Link>

        <div className="relative">
          <button
            onClick={() => setProfileOpen((o) => !o)}
            className="flex items-center gap-2 rounded-full pl-1 pr-2 hover:bg-bg-muted"
          >
            <span className="flex size-9 items-center justify-center rounded-full bg-secondary/10 text-sm font-bold text-secondary">
              {getInitials(`${currentUser.firstName} ${currentUser.lastName}`)}
            </span>
            <span className="hidden text-left text-sm sm:block">
              <span className="block font-semibold text-primary">{currentUser.firstName}</span>
            </span>
          </button>

          {profileOpen && (
            <div className="absolute right-0 top-full mt-2 w-48 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white p-2 shadow-[var(--shadow-elevated)]">
              <Link href="/settings" className="block rounded-[var(--radius-sm)] px-3 py-2 text-sm text-primary hover:bg-bg-muted">
                Settings
              </Link>
              <Link href="/support" className="block rounded-[var(--radius-sm)] px-3 py-2 text-sm text-primary hover:bg-bg-muted">
                Help & Support
              </Link>
              <Link href="/login" className="block rounded-[var(--radius-sm)] px-3 py-2 text-sm text-danger hover:bg-danger-bg">
                Logout
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
