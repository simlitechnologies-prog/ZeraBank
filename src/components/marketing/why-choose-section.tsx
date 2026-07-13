"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const POINTS = [
  "Keine monatlichen Gebühren oder Mindestguthaben",
  "Einlagensicherung bis zu 100.000 € pro Konto",
  "KI-gestützte Ausgabenanalyse und Budget-Benachrichtigungen",
  "Sofortige virtuelle Karten für sicheres Online-Shopping",
  "24/7 Support durch echte Menschen, nicht nur Chatbots",
];

export function WhyChooseSection() {
  return (
    <section className="py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2 lg:px-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="font-display text-3xl font-extrabold text-primary sm:text-4xl">
            Warum Kunden die Zera Bank wählen
          </h2>
          <p className="mt-4 text-text-muted">
            Wir haben die Zera Bank um eine Idee herum aufgebaut: Banking sollte
            mühelos, transparent und wirklich hilfreich sein.
          </p>
          <ul className="mt-8 space-y-4">
            {POINTS.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-success" />
                <span className="text-primary">{point}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
