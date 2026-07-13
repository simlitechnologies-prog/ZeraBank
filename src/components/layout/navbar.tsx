"use client";

import * as React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, Landmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  {
    label: "Privatkunden",
    items: [
      { label: "Privatkunden-Banking", href: "/privatkunden" },
      { label: "Tagesgeld & Sparen", href: "/sparen" },
      { label: "Girokonten", href: "/girokonten" },
      { label: "Kreditkarten", href: "/kreditkarten" },
      { label: "Darlehen", href: "/darlehen" },
    ],
  },
  {
    label: "Geschäftskunden",
    items: [
      { label: "Geschäftskunden-Banking", href: "/geschaeftskunden" },
      { label: "Investitionen", href: "/investitionen" },
    ],
  },
  { label: "Sicherheit", href: "/sicherheit" },
  { label: "Preise", href: "/preise" },
  { label: "Über uns", href: "/ueber-uns" },
];

export function Navbar() {
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [openMenu, setOpenMenu] = React.useState<string | null>(null);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled ? "glass shadow-[var(--shadow-soft)]" : "bg-transparent",
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2 font-display text-xl font-extrabold text-primary"
        >
          <span className="flex size-9 items-center justify-center rounded-[var(--radius-sm)] gradient-brand text-white">
            <Landmark className="size-5" />
          </span>
          Zera Bank
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) =>
            link.items ? (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => setOpenMenu(link.label)}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <button className="flex items-center gap-1 rounded-[var(--radius-sm)] px-4 py-2 text-sm font-medium text-primary hover:bg-bg-muted">
                  {link.label}
                  <ChevronDown className="size-3.5" />
                </button>
                <AnimatePresence>
                  {openMenu === link.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.15 }}
                      className="absolute left-0 top-full w-56 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white p-2 shadow-[var(--shadow-elevated)]"
                    >
                      {link.items.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="block rounded-[var(--radius-sm)] px-3 py-2 text-sm text-primary hover:bg-bg-muted"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link
                key={link.href}
                href={link.href!}
                className="rounded-[var(--radius-sm)] px-4 py-2 text-sm font-medium text-primary hover:bg-bg-muted"
              >
                {link.label}
              </Link>
            ),
          )}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/login">Anmelden</Link>
          </Button>
          <Button variant="primary" size="sm" asChild>
            <Link href="/register">Konto eröffnen</Link>
          </Button>
        </div>

        <button
          className="text-primary lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menü umschalten"
        >
          {mobileOpen ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden bg-white lg:hidden"
          >
            <div className="flex flex-col gap-1 px-6 pb-6">
              {NAV_LINKS.flatMap((l) => l.items ?? [l]).map((item) => (
                <Link
                  key={item.href}
                  href={item.href!}
                  className="rounded-[var(--radius-sm)] px-3 py-2.5 text-sm font-medium text-primary hover:bg-bg-muted"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <div className="mt-3 flex flex-col gap-2">
                <Button variant="outline" asChild>
                  <Link href="/login">Anmelden</Link>
                </Button>
                <Button variant="primary" asChild>
                  <Link href="/register">Konto eröffnen</Link>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
