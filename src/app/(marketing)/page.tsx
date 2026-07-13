import { HeroSection } from "@/components/marketing/hero-section";
import { TrustedBy } from "@/components/marketing/trusted-by";
import { FeaturesSection } from "@/components/marketing/features-section";
import { StatsSection } from "@/components/marketing/stats-section";
import { AccountTypesSection } from "@/components/marketing/account-types-section";
import { ServicesSection } from "@/components/marketing/services-section";
import { WhyChooseSection } from "@/components/marketing/why-choose-section";
import { TestimonialsSection } from "@/components/marketing/testimonials-section";
import { SecuritySection } from "@/components/marketing/security-section";

import { NewsSection } from "@/components/marketing/news-section";
import { CtaNewsletterSection } from "@/components/marketing/cta-newsletter-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustedBy />
      <FeaturesSection />
      <StatsSection />
      <AccountTypesSection />
      <ServicesSection />
      <WhyChooseSection />
      <TestimonialsSection />
      <SecuritySection />

      <NewsSection />
      <CtaNewsletterSection />
    </>
  );
}
