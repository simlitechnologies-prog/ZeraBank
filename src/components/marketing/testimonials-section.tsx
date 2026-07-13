"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { getInitials } from "@/lib/utils";

const TESTIMONIALS = [
  {
    name: "Dr. Klaus Weber",
    role: "Geschäftsführer (Mittelstand)",
    quote:
      "Das Geschäftskonto der Zera Bank hat meinen Rechnungsaufwand halbiert und der Support erreicht tatsächlich einen echten Menschen am Telefon.",
  },
  {
    name: "Petra Müller",
    role: "Softwareentwicklerin",
    quote:
      "Die Sparziel-Funktion hat mich endlich dazu gebracht, für eine Immobilie zu sparen. Die Fortschrittsanzeige zu beobachten ist seltsam motivierend.",
  },
  {
    name: "Hans Schmidt",
    role: "Freiberuflicher Designer",
    quote:
      "Ich verwalte drei Währungen für internationale Kunden und die Zera Bank meistert das ohne die üblichen Wechselkursprobleme.",
  },
];

export function TestimonialsSection() {
  return (
    <section className="bg-bg-muted py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-extrabold text-primary sm:text-4xl">
            Was unsere Kunden sagen
          </h2>
          <p className="mt-3 text-text-muted">
            Über 50.000 zufriedene Kunden vertrauen der Zera Bank
          </p>
        </div>
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-white p-7"
            >
              <div className="flex gap-0.5 text-warning">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} className="size-4 fill-current" />
                ))}
              </div>
              <p className="mt-4 text-sm text-primary">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="mt-6 flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-full bg-secondary/10 text-sm font-bold text-secondary">
                  {getInitials(t.name)}
                </span>
                <div>
                  <p className="text-sm font-bold text-primary">{t.name}</p>
                  <p className="text-xs text-text-muted">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
