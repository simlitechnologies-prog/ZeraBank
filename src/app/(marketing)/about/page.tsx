import type { Metadata } from "next";
import { PageHero } from "@/components/marketing/page-hero";
import { StatisticCard } from "@/components/banking/statistic-card";
import { Users, Globe2, Banknote, Award } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Zera Bank's mission to make banking simpler, fairer, and more transparent.",
};

const VALUES = [
  {
    title: "Transparency",
    desc: "No hidden fees, no fine print. What you see is what you get.",
  },
  {
    title: "Security first",
    desc: "Every decision starts with the question: does this protect our customers?",
  },
  {
    title: "Built for everyone",
    desc: "From first paychecks to first investments, Zera Bank grows with you.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our story"
        title="Banking, reimagined for how people actually live"
        description="Zera Bank was founded to remove the friction, fees, and fine print from everyday banking — and replace it with something people genuinely enjoy using."
      />

      <section className="py-20">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <h2 className="font-display text-2xl font-extrabold text-primary">
            Our mission
          </h2>
          <p className="mt-4 text-text-muted">
            We started Zera Bank after watching too many people get burned by
            overdraft fees, confusing terms, and banks that felt more like
            obstacles than partners. We set out to build a digital bank that
            treats customers like adults — clear pricing, fast support, and
            tools that actually help people save, spend, and invest with
            confidence.
          </p>
          <p className="mt-4 text-text-muted">
            Today, Zera Bank serves millions of customers across dozens of
            countries, processing billions in transactions every year while
            maintaining the same core promise we started with: banking that
            works for you, not against you.
          </p>
        </div>
      </section>

      <section className="bg-bg-muted py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
            <StatisticCard
              icon={<Users className="size-5" />}
              value="2.4M+"
              label="Customers worldwide"
            />
            <StatisticCard
              icon={<Globe2 className="size-5" />}
              value="42"
              label="Countries"
            />
            <StatisticCard
              icon={<Banknote className="size-5" />}
              value="$8.1B"
              label="Processed yearly"
            />
            <StatisticCard
              icon={<Award className="size-5" />}
              value="12"
              label="Industry awards"
            />
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="text-center font-display text-2xl font-extrabold text-primary">
            What we believe
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {VALUES.map((v) => (
              <div
                key={v.title}
                className="rounded-[var(--radius-lg)] border border-[var(--color-border)] p-6"
              >
                <h3 className="font-bold text-primary">{v.title}</h3>
                <p className="mt-2 text-sm text-text-muted">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
