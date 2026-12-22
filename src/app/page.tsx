import { HeroSection } from "@/components/hero/HeroSection";
import { BrandsAndExploreSection } from "@/components/storefront/BrandsAndExploreSection";
import { EventsAndBenefitsSection } from "@/components/storefront/EventsAndBenefitsSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <BrandsAndExploreSection />
      <EventsAndBenefitsSection />
    </>
  );
}
