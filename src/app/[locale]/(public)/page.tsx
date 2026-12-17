import { Hero } from "@/features/landing/components/hero";
import { FeaturesSection, HowItWorksSection, PricingBanner, SupportedVulnerabilitiesSection } from "@/features/landing/components/landing-sections";
import { PublicFooter } from "@/features/landing/components/public-footer";
import { PublicNav } from "@/features/landing/components/public-nav";

export default function LandingPage() {
  return (
    <div className=" w-full overflow-x-clip">
      <PublicNav />
      <main>
        <Hero />
        <FeaturesSection />
        <HowItWorksSection />
        <SupportedVulnerabilitiesSection />
        <PricingBanner />
      </main>
      <PublicFooter />
    </div>
  );
}
