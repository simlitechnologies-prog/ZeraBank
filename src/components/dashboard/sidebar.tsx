"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Wallet,
  ArrowLeftRight,
  CreditCard,
  Send,
  Users2,
  Landmark,
  LineChart,
  Target,
  FileText,
  Bell,
  Settings,
  LifeBuoy,
  LogOut,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useUIStore } from "@/hooks/use-ui-store";
import { unreadCount } from "@/data/mock-notifications";

const NAV_ITEMS = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Accounts", href: "/accounts", icon: Wallet },
  { label: "Transactions", href: "/transactions", icon: ArrowLeftRight },
  { label: "Cards", href: "/cards", icon: CreditCard },
  { label: "Transfers", href: "/transfers", icon: Send },
  { label: "Beneficiaries", href: "/beneficiaries", icon: Users2 },
  { label: "Loans", href: "/loans", icon: Landmark },
  { label: "Investments", href: "/investments", icon: LineChart },
  { label: "Savings Goals", href: "/savings-goals", icon: Target },
  { label: "Statements", href: "/statements", icon: FileText },
  {
    label: "Notifications",
    href: "/notifications",
    icon: Bell,
    badge: unreadCount,
  },
  { label: "Settings", href: "/settings", icon: Settings },
  { label: "Support", href: "/support", icon: LifeBuoy },
];

export function Sidebar() {
  const pathname = usePathname();
  const { mobileSidebarOpen, setMobileSidebarOpen } = useUIStore();

  return (
    <>
      {mobileSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setMobileSidebarOpen(false)}
        />
      )}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-primary text-white transition-transform lg:sticky lg:top-0 lg:h-screen lg:translate-x-0",
          mobileSidebarOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex items-center justify-between px-6 py-6">
          <Link
            href="/dashboard"
            className="flex items-center gap-2 font-display text-lg font-extrabold"
          >
            <span className="flex size-9 items-center justify-center rounded-[var(--radius-sm)] gradient-brand text-white">
              <Landmark className="size-5" />
            </span>
            Zera Bank
          </Link>
          <button
            className="text-white/60 lg:hidden"
            onClick={() => setMobileSidebarOpen(false)}
            aria-label="Close menu"
          >
            <X className="size-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-4 py-2">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileSidebarOpen(false)}
                className={cn(
                  "flex items-center justify-between rounded-[var(--radius-md)] px-3.5 py-2.5 text-sm font-medium transition-colors",
                  active
                    ? "bg-white/10 text-white"
                    : "text-white/60 hover:bg-white/5 hover:text-white",
                )}
              >
                <span className="flex items-center gap-3">
                  <item.icon className="size-[18px]" />
                  {item.label}
                </span>
                {!!item.badge && (
                  <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-danger px-1.5 text-[10px] font-bold">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-white/10 px-4 py-4">
          <Link
            href="/login"
            className="flex items-center gap-3 rounded-[var(--radius-md)] px-3.5 py-2.5 text-sm font-medium text-white/60 hover:bg-white/5 hover:text-white"
          >
            <LogOut className="size-[18px]" />
            Logout
          </Link>
        </div>
      </aside>
    </>
  );
}
