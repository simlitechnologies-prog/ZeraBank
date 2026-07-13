import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/marketing/page-hero";
import { Button } from "@/components/ui/button";
import { Wallet, PiggyBank, CreditCard, Landmark, Globe, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Personal Banking",
  description: "Checking, savings, credit cards, and loans built around how you actually spend and save.",
};

const PRODUCTS = [
  { icon: Wallet, title: "Current Accounts", desc: "Fee-free everyday spending with instant notifications.", href: "/current-accounts" },
  { icon: PiggyBank, title: "Savings Accounts", desc: "Earn up to 4.5% APY with automated savings goals.", href: "/savings" },
  { icon: CreditCard, title: "Credit Cards", desc: "Cashback and travel rewards with no annual fee options.", href: "/credit-cards" },
  { icon: Landmark, title: "Personal Loans", desc: "Fast approval, transparent rates, flexible terms.", href: "/loans" },
  { icon: Globe, title: "Foreign Currency", desc: "Hold and spend in 12+ currencies with no markup.", href: "/personal-banking" },
];

export default function PersonalBankingPage() {
  return (
    <>
      <PageHero
        eyebrow="Personal Banking"
        title="Everyday banking that works as hard as you do"
        description="Checking, savings, credit, and loans — all in one app, with no hidden fees."
      />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.map((p) => (
              <div key={p.title} className="flex flex-col rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-white p-7">
                <div className="flex size-12 items-center justify-center rounded-[var(--radius-md)] bg-secondary/10 text-secondary">
                  <p.icon className="size-6" />
                </div>
                <h3 className="mt-5 text-lg font-bold text-primary">{p.title}</h3>
                <p className="mt-2 flex-1 text-sm text-text-muted">{p.desc}</p>
                <Link href={p.href} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-secondary hover:underline">
                  Learn more <ArrowRight className="size-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-primary py-20 text-center text-white">
        <div className="mx-auto max-w-2xl px-6 lg:px-8">
          <h2 className="font-display text-3xl font-extrabold">Open your account in under 5 minutes</h2>
          <p className="mt-4 text-white/60">No paperwork. No branch visits. Just your phone and a few details.</p>
          <Button variant="accent" size="lg" className="mt-8" asChild>
            <Link href="/register">Get Started</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
