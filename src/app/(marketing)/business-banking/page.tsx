import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/marketing/page-hero";
import { Button } from "@/components/ui/button";
import {
  Building2,
  Receipt,
  Users2,
  LineChart,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Business Banking",
  description:
    "Business accounts, invoicing, payroll, and credit built for startups and growing teams.",
};

const FEATURES = [
  {
    icon: Building2,
    title: "Business Accounts",
    desc: "Free business checking with no minimum balance.",
  },
  {
    icon: Receipt,
    title: "Invoicing & Payments",
    desc: "Send invoices and get paid faster, in any currency.",
  },
  {
    icon: Users2,
    title: "Team Cards",
    desc: "Issue cards to employees with custom spending limits.",
  },
  {
    icon: LineChart,
    title: "Cash Flow Insights",
    desc: "Real-time analytics on revenue, expenses, and runway.",
  },
  {
    icon: ShieldCheck,
    title: "Fraud Protection",
    desc: "24/7 monitoring and instant card freeze controls.",
  },
];

export default function BusinessBankingPage() {
  return (
    <>
      <PageHero
        eyebrow="Business Banking"
        title="Banking built for builders"
        description="From solo freelancers to scaling teams, Zera Bank Business gives you the tools to manage money without slowing down."
      />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <div
                key={f.title}
                className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-white p-7"
              >
                <div className="flex size-12 items-center justify-center rounded-[var(--radius-md)] bg-accent/15 text-accent-dark">
                  <f.icon className="size-6" />
                </div>
                <h3 className="mt-5 text-lg font-bold text-primary">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm text-text-muted">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-bg-muted py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <h2 className="font-display text-3xl font-extrabold text-primary">
              Built to scale with your business
            </h2>
            <p className="mt-4 text-text-muted">
              Whether you&apos;re invoicing your first client or managing
              payroll for a 50-person team, Zera Bank Business adapts to where
              you are — with transparent pricing at every stage.
            </p>
            <Button size="lg" className="mt-7" asChild>
              <Link href="/register">
                Open a business account <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
          <div className="rounded-[var(--radius-xl)] gradient-mesh p-10 text-center text-white/80">
            Business dashboard preview placeholder
          </div>
        </div>
      </section>
    </>
  );
}
