import type { Metadata } from "next";
import { PageHero } from "@/components/marketing/page-hero";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Zera Bank collects, uses, and protects your personal information.",
};

const SECTIONS = [
  {
    title: "1. Information we collect",
    body: "We collect information you provide directly (such as your name, email, and identity documents during onboarding), as well as information generated through your use of Zera Bank, including transaction history, device data, and app usage patterns.",
  },
  {
    title: "2. How we use your information",
    body: "Your information is used to provide and improve banking services, verify your identity, detect and prevent fraud, comply with regulatory requirements, and communicate important account updates.",
  },
  {
    title: "3. How we share your information",
    body: "We do not sell your personal data. We may share information with regulators, payment networks, and service providers strictly as needed to operate Zera Bank and comply with applicable law.",
  },
  {
    title: "4. Data security",
    body: "We use industry-standard encryption, access controls, and monitoring to protect your information. Despite these measures, no system is completely secure, and we encourage you to use strong passwords and enable two-factor authentication.",
  },
  {
    title: "5. Your rights",
    body: "Depending on your jurisdiction, you may have the right to access, correct, or delete your personal information, and to object to certain processing activities. Contact privacy@Zera Bank.example.com to exercise these rights.",
  },
  {
    title: "6. Data retention",
    body: "We retain your information for as long as your account is active and as required to meet legal, regulatory, and accounting obligations after account closure.",
  },
  {
    title: "7. Changes to this policy",
    body: "We may update this policy from time to time. We will notify you of material changes through the app or by email before they take effect.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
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
