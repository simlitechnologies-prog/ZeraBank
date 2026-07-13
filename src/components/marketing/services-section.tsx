"use client";

import { motion } from "framer-motion";
import {
  CreditCard,
  Send,
  LineChart,
  Landmark,
  Smartphone,
  HeartHandshake,
} from "lucide-react";

const SERVICES = [
  {
    icon: CreditCard,
    title: "Kreditkarten",
    desc: "Cashback- und Reisekreditkarten ohne Jahresgebühr.",
  },
  {
    icon: Send,
    title: "Geldtransfers",
    desc: "Inlands- und Auslandsüberweisungen mit transparenten Wechselkursen.",
  },
  {
    icon: LineChart,
    title: "Investments",
    desc: "Aktien, ETFs, Investmentfonds und Kryptowährungen in einer Übersicht.",
  },
  {
    icon: Landmark,
    title: "Darlehen & Kredite",
    desc: "Privat-, Auto-, Baufinanzierungs- und Geschäftskredite mit schneller Zusage.",
  },
  {
    icon: Smartphone,
    title: "Mobile Banking",
    desc: "Volle Bankfunktionen in einem schnellen, intuitiven mobilen Erlebnis.",
  },
  {
    icon: HeartHandshake,
    title: "24/7 Support",
    desc: "Live-Chat und Telefonsupport, wenn Sie uns brauchen.",
  },
];

export function ServicesSection() {
  return (
    <section className="bg-primary py-24 text-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-extrabold sm:text-4xl">
            Banking, das mit Ihnen wächst
          </h2>
          <p className="mt-4 text-white/60">
            Vom ersten Gehalt bis zum ersten Investment-Portfolio.
          </p>
        </div>
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="glass-dark rounded-[var(--radius-lg)] p-7"
            >
              <div className="flex size-12 items-center justify-center rounded-[var(--radius-md)] bg-accent/20 text-accent">
                <s.icon className="size-6" />
              </div>
              <h3 className="mt-5 text-lg font-bold">{s.title}</h3>
              <p className="mt-2 text-sm text-white/60">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
