import type { Metadata } from "next";
import { PageHero } from "@/components/marketing/page-hero";
import {
  Lock,
  Fingerprint,
  Eye,
  ShieldCheck,
  KeyRound,
  Bell,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Security",
  description:
    "How Zera Bank protects your money and data with bank-grade security at every layer.",
};

const LAYERS = [
  {
    icon: Lock,
    title: "256-bit encryption",
    desc: "All data is encrypted in transit and at rest using AES-256.",
  },
  {
    icon: Fingerprint,
    title: "Biometric authentication",
    desc: "Face ID and fingerprint login on supported devices.",
  },
  {
    icon: KeyRound,
    title: "Two-factor authentication",
    desc: "An extra verification step for logins and sensitive actions.",
  },
  {
    icon: Eye,
    title: "Real-time fraud monitoring",
    desc: "AI models flag unusual activity within milliseconds.",
  },
  {
    icon: Bell,
    title: "Instant alerts",
    desc: "Get notified immediately for every transaction and login.",
  },
  {
    icon: ShieldCheck,
    title: "Deposit protection",
    desc: "Funds protected up to $250,000 per depositor, per account category.",
  },
];

export default function SecurityPage() {
  return (
    <>
      <PageHero
        eyebrow="Security"
        title="Your money, protected at every layer"
        description="Zera Bank combines modern security infrastructure with proactive monitoring so you can bank with confidence."
      />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {LAYERS.map((l) => (
              <div
                key={l.title}
                className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-white p-7"
              >
                <l.icon className="size-6 text-secondary" />
                <h3 className="mt-4 font-bold text-primary">{l.title}</h3>
                <p className="mt-2 text-sm text-text-muted">{l.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-bg-muted py-20">
        <div className="mx-auto max-w-3xl px-6 text-center lg:px-8">
          <h2 className="font-display text-2xl font-extrabold text-primary">
            Report a security concern
          </h2>
          <p className="mt-4 text-text-muted">
            If you believe your account has been compromised or you&apos;ve
            spotted a vulnerability, contact our security team immediately at{" "}
            <span className="font-semibold text-primary">
              security@Zera Bank.example.com
            </span>
            . We respond to all reports within 24 hours.
          </p>
        </div>
      </section>
    </>
  );
}
