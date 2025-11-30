"use client";

import { FooterSection } from "../common/nav/footer";
import { CTASection } from "./cta-section";
import { FeaturesSection } from "./feature-section";
import { HeroSection } from "./hero-section";
import { PreviewSection } from "./preview-section";
import { PricingSection } from "./pricing-section";
import { ProcessSection } from "./process-section";

export const LandingPage = () => {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <PreviewSection />
      <FeaturesSection />
      <ProcessSection />
      <PricingSection />
      <CTASection />
      <FooterSection />
    </main>
  );
}
