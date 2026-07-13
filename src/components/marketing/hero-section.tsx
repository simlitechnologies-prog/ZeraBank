"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ShieldCheck, TrendingUp, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden gradient-mesh pb-24 pt-20 text-white lg:pb-32 lg:pt-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 lg:grid-cols-2 lg:gap-8 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-center"
        >
          <span className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold backdrop-blur">
            <ShieldCheck className="size-3.5 text-accent" /> Einlagensicherung
            für jedes Konto
          </span>
          <h1 className="font-display text-4xl font-extrabold leading-[1.1] sm:text-5xl lg:text-6xl">
            Intelligentes Banking.
            <br />
            <span className="text-gradient bg-gradient-to-r from-accent to-accent-light bg-clip-text text-transparent">
              Besser leben.
            </span>
          </h1>
          <p className="mt-6 max-w-md text-lg text-white/70">
            Eine App für Ausgaben, Sparen und Investieren – mit
            Echtzeit-Einblicken, sofortigen Überweisungen und null versteckten
            Gebühren.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button variant="accent" size="lg" asChild>
              <Link href="/register">
                Kostenloses Konto eröffnen <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-white/30 bg-transparent text-white hover:bg-white/10"
              asChild
            >
              <Link href="/privatkunden">Features entdecken</Link>
            </Button>
          </div>
          <div className="mt-10 flex items-center gap-8 text-sm text-white/60">
            <div>
              <div className="font-display text-2xl font-bold text-white">
                2,4 Mio.+
              </div>
              Kunden
            </div>
            <div>
              <div className="font-display text-2xl font-bold text-white">
                8,1 Mrd. €
              </div>
              Jährliches Transaktionsvolumen
            </div>
            <div>
              <div className="font-display text-2xl font-bold text-white">
                4,9/5
              </div>
              App-Bewertung
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92, rotate: 2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative flex items-center justify-center"
        >
          <div className="glass-dark relative w-full max-w-sm rounded-[var(--radius-xl)] p-6 shadow-[var(--shadow-elevated)]">
            <div className="flex items-center justify-between text-white/70">
              <span className="text-sm">Gesamtsaldo</span>
              <Wallet className="size-4" />
            </div>
            <div className="mt-2 font-display text-4xl font-extrabold text-white">
              48.210,32 €
            </div>
            <div className="mt-1 flex items-center gap-1 text-sm text-success-light">
              <TrendingUp className="size-4" /> +12,4 % diesen Monat
            </div>

            <div className="mt-6 space-y-3">
              {[
                {
                  name: "Girokonto",
                  amount: "12.480,00 €",
                  color: "bg-accent",
                },
                {
                  name: "Tagesgeld",
                  amount: "28.930,32 €",
                  color: "bg-success",
                },
                {
                  name: "Depot",
                  amount: "6.800,00 €",
                  color: "bg-secondary-light",
                },
              ].map((acc) => (
                <div
                  key={acc.name}
                  className="flex items-center justify-between rounded-[var(--radius-md)] bg-white/5 px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <span className={`size-2.5 rounded-full ${acc.color}`} />
                    <span className="text-sm text-white/80">{acc.name}</span>
                  </div>
                  <span className="text-sm font-semibold text-white">
                    {acc.amount}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="glass absolute -bottom-6 -left-6 hidden rounded-[var(--radius-lg)] p-4 shadow-[var(--shadow-elevated)] sm:block"
          >
            <p className="text-xs text-text-muted">Sparziel</p>
            <p className="font-display text-lg font-bold text-primary">
              Eigenheim — 68 %
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
