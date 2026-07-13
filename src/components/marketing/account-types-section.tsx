"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Wallet, PiggyBank, Building2, Globe, Users, ArrowRight } from "lucide-react";

const ACCOUNTS = [
  { icon: Wallet, name: "Checking", desc: "Everyday spending with no fees and instant notifications.", href: "/current-accounts" },
  { icon: PiggyBank, name: "Savings", desc: "Earn up to 4.5% APY with goal-based automated savings.", href: "/savings" },
  { icon: Building2, name: "Business", desc: "Built for freelancers, startups, and growing teams.", href: "/business-banking" },
  { icon: Globe, name: "Foreign Currency", desc: "Hold and spend in 12+ currencies with no conversion markup.", href: "/personal-banking" },
  { icon: Users, name: "Joint Account", desc: "Share an account with a partner, family member, or roommate.", href: "/personal-banking" },
];

export function AccountTypesSection() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-3xl font-extrabold text-primary sm:text-4xl">An account for every need</h2>
            <p className="mt-3 max-w-lg text-text-muted">Open as many accounts as you need, all from one login.</p>
          </div>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {ACCOUNTS.map((acc, i) => (
            <motion.div
              key={acc.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="flex flex-col rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-white p-6"
            >
              <div className="flex size-11 items-center justify-center rounded-full bg-accent/15 text-accent-dark">
                <acc.icon className="size-5" />
              </div>
              <h3 className="mt-4 font-bold text-primary">{acc.name}</h3>
              <p className="mt-2 flex-1 text-sm text-text-muted">{acc.desc}</p>
              <Link href={acc.href} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-secondary hover:underline">
                Learn more <ArrowRight className="size-3.5" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
