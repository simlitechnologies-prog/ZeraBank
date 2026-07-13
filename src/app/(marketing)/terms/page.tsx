import type { Metadata } from "next";
import { PageHero } from "@/components/marketing/page-hero";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms and conditions governing your use of Zera Bank.",
};

const SECTIONS = [
  {
    title: "1. Acceptance of terms",
    body: "By creating a Zera Bank account, you agree to be bound by these Terms of Service and our Privacy Policy. If you do not agree, you may not use our services.",
  },
  {
    title: "2. Eligibility",
    body: "You must be at least 18 years old and a resident of a supported country to open a Zera Bank account. You are responsible for ensuring the accuracy of information provided during onboarding.",
  },
  {
    title: "3. Account use",
    body: "You agree to use Zera Bank only for lawful purposes and not to engage in fraud, money laundering, or any activity that violates applicable law or these terms.",
  },
  {
    title: "4. Fees",
    body: "Fees associated with your account are disclosed in our Pricing page and your account agreement. We will notify you in advance of any material changes to fees.",
  },
  {
    title: "5. Liability",
    body: "Zera Bank is not liable for indirect or consequential damages arising from your use of the service, except where prohibited by applicable law.",
  },
  {
    title: "6. Account termination",
    body: "We may suspend or close your account if we reasonably believe you have violated these terms, engaged in fraudulent activity, or as required by law.",
  },
  {
    title: "7. Governing law",
    body: "These terms are governed by the laws of the jurisdiction in which Zera Bank is licensed to operate, without regard to conflict of law principles.",
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms of Service"
        description="Last updated June 1, 2026"
      />
      <section className="py-20">
        <div className="mx-auto max-w-3xl space-y-10 px-6 lg:px-8">
          {SECTIONS.map((s) => (
            <div key={s.title}>
              <h2 className="font-display text-lg font-bold text-primary">
                {s.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-text-muted">
                {s.body}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
