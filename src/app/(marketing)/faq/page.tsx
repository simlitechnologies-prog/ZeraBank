import type { Metadata } from "next";
import { PageHero } from "@/components/marketing/page-hero";
import { FaqAccordion } from "@/components/marketing/faq-accordion";
import { faqs } from "@/data/faqs";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers to common questions about Zera Bank accounts, cards, transfers, loans, and security.",
};

export default function FaqPage() {
  const categories = Array.from(new Set(faqs.map((f) => f.category)));

  return (
    <>
      <PageHero eyebrow="Help Center" title="Frequently asked questions" />
      <section className="py-20">
        <div className="mx-auto max-w-3xl space-y-12 px-6 lg:px-8">
          {categories.map((category) => (
            <div key={category}>
              <h2 className="mb-4 font-display text-xl font-extrabold text-primary">
                {category}
              </h2>
              <FaqAccordion
                items={faqs.filter((f) => f.category === category)}
              />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
