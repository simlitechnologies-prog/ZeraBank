"use client";

import { motion } from "framer-motion";
import {
  Zap,
  ShieldCheck,
  PiggyBank,
  LineChart,
  Send,
  Smartphone,
} from "lucide-react";

const FEATURES = [
  {
    icon: Zap,
    title: "Instant Transfers",
    desc: "Send and receive money in seconds, locally or across borders.",
  },
  {
    icon: ShieldCheck,
    title: "Bank-Grade Security",
    desc: "256-bit encryption, biometric login, and real-time fraud monitoring.",
  },
  {
    icon: PiggyBank,
    title: "Smart Savings",
    desc: "Automated round-ups and goal-based savings that grow with you.",
  },
  {
    icon: LineChart,
    title: "Investing Made Simple",
    desc: "Build a portfolio across stocks, ETFs, and funds in minutes.",
  },
  {
    icon: Send,
    title: "Zero Hidden Fees",
    desc: "No monthly fees, no minimum balance, no surprises.",
  },
  {
    icon: Smartphone,
    title: "Mobile First",
    desc: "Manage every account, card, and goal from one sleek app.",
  },
];

export function FeaturesSection() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-extrabold text-primary sm:text-4xl">
            Everything you need, nothing you don&apos;t
          </h2>
          <p className="mt-4 text-text-muted">
            Zera Bank brings spending, saving, and investing into a single,
            beautifully simple experience.
          </p>
        </div>
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="group rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-white p-7 transition-shadow hover:shadow-[var(--shadow-elevated)]"
            >
              <div className="flex size-12 items-center justify-center rounded-[var(--radius-md)] gradient-brand text-white transition-transform group-hover:scale-110">
                <f.icon className="size-6" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-primary">{f.title}</h3>
              <p className="mt-2 text-sm text-text-muted">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
