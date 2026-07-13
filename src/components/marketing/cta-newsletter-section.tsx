"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Mail, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function CtaNewsletterSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="gradient-brand relative overflow-hidden rounded-[var(--radius-xl)] px-8 py-14 text-center text-white sm:px-16"
        >
          <h2 className="font-display text-3xl font-extrabold sm:text-4xl">
            Ready to bank smarter?
          </h2>
          <p className="mx-auto mt-4 max-w-md text-white/70">
            Open a Zera Bank account in under five minutes. No paperwork, no
            branch visits.
          </p>
          <Button variant="accent" size="lg" className="mt-8">
            Open a free account <ArrowRight className="size-4" />
          </Button>

          <div className="mx-auto mt-10 max-w-md border-t border-white/15 pt-8">
            <p className="text-sm text-white/70">
              Get product updates and money tips in your inbox
            </p>
            {submitted ? (
              <p className="mt-4 flex items-center justify-center gap-2 text-sm font-semibold text-accent">
                <CheckCircle2 className="size-4" /> You&apos;re subscribed!
              </p>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="mt-4 flex flex-col gap-3 sm:flex-row"
              >
                <div className="relative flex-1">
                  <Mail className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-text-subtle" />
                  <Input
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-white pl-10 text-primary"
                  />
                </div>
                <Button type="submit" variant="dark">
                  Subscribe
                </Button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
