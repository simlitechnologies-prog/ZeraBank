import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/marketing/page-hero";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Simple, transparent pricing for personal and business banking. No hidden fees.",
};

const PLANS = [
  {
    name: "Essential",
    price: "Free",
    desc: "Everyday banking for individuals",
    features: ["Free current & savings accounts", "Free debit card", "Standard transfers", "Email support"],
    cta: "Get Started",
    featured: false,
  },
  {
    name: "Plus",
    price: "$9/mo",
    desc: "For people who want more",
    features: ["Everything in Essential", "4.5% APY on savings", "No FX fees abroad", "Priority live chat support", "2 free virtual cards"],
    cta: "Upgrade to Plus",
    featured: true,
  },
  {
    name: "Business",
    price: "$29/mo",
    desc: "For startups and growing teams",
    features: ["Business checking account", "Unlimited invoicing", "Team cards & spend controls", "Dedicated account manager", "API access"],
    cta: "Open Business Account",
    featured: false,
  },
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Simple pricing. No surprises."
        description="Pick the plan that fits how you bank. Upgrade, downgrade, or cancel anytime."
      />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`flex flex-col rounded-[var(--radius-lg)] border p-8 ${
                  plan.featured
                    ? "border-secondary bg-primary text-white shadow-[var(--shadow-elevated)]"
                    : "border-[var(--color-border)] bg-white"
                }`}
              >
                <h3 className={`font-bold ${plan.featured ? "text-white" : "text-primary"}`}>{plan.name}</h3>
                <p className={`mt-1 text-sm ${plan.featured ? "text-white/60" : "text-text-muted"}`}>{plan.desc}</p>
                <p className={`mt-5 font-display text-4xl font-extrabold ${plan.featured ? "text-white" : "text-primary"}`}>
                  {plan.price}
                </p>
                <ul className="mt-6 flex-1 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className={`flex items-start gap-2.5 text-sm ${plan.featured ? "text-white/80" : "text-text-muted"}`}>
                      <Check className={`mt-0.5 size-4 shrink-0 ${plan.featured ? "text-accent" : "text-success"}`} />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button variant={plan.featured ? "accent" : "primary"} className="mt-8" asChild>
                  <Link href="/register">{plan.cta}</Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
