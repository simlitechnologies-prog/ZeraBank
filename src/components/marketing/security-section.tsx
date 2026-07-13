"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Lock, Fingerprint, Eye } from "lucide-react";

const POINTS = [
  {
    icon: Lock,
    title: "256-bit Encryption",
    desc: "All data is encrypted in transit and at rest.",
  },
  {
    icon: Fingerprint,
    title: "Biometric Login",
    desc: "Face ID and fingerprint authentication built in.",
  },
  {
    icon: Eye,
    title: "Real-Time Monitoring",
    desc: "AI-driven fraud detection flags suspicious activity instantly.",
  },
  {
    icon: ShieldCheck,
    title: "Deposit Protection",
    desc: "Funds protected up to $250,000 per depositor.",
  },
];

export function SecuritySection() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-success-bg px-4 py-1.5 text-xs font-semibold text-success">
              <ShieldCheck className="size-3.5" /> Security first
            </span>
            <h2 className="mt-5 font-display text-3xl font-extrabold text-primary sm:text-4xl">
              Your money, protected at every layer
            </h2>
            <p className="mt-4 text-text-muted">
              Zera Bank combines bank-grade infrastructure with modern security
              tooling so you can bank with confidence.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {POINTS.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-white p-6"
              >
                <p.icon className="size-6 text-secondary" />
                <h3 className="mt-3 font-bold text-primary">{p.title}</h3>
                <p className="mt-1.5 text-sm text-text-muted">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
