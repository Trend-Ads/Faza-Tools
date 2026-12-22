import { AboutHeritageSection } from "@/components/about/AboutHeritageSection";
import { ShopByBrandSection } from "@/components/brands/ShopByBrandSection";
import { TopCategoriesSection } from "@/components/categories/TopCategoriesSection";
import { TopDealsSection } from "@/components/deals/TopDealsSection";
import { ShopByEventSection } from "@/components/events/ShopByEventSection";
import { ExploreProductsSection } from "@/components/explore/ExploreProductsSection";
import { FeaturedCategoriesSection } from "@/components/featured-categories/FeaturedCategoriesSection";
import { HeroSection } from "@/components/hero/HeroSection";
import { PromoShowcaseSection } from "@/components/promo-showcase/PromoShowcaseSection";
import { CustomerReviewsSection } from "@/components/reviews/CustomerReviewsSection";
import { WhyShopSection } from "@/components/why-shop/WhyShopSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <TopDealsSection />
      <TopCategoriesSection />
      <ShopByBrandSection />
      <ExploreProductsSection />
      <ShopByEventSection />
      <FeaturedCategoriesSection />
      <PromoShowcaseSection />
      <WhyShopSection />
      <AboutHeritageSection />
      <CustomerReviewsSection />
    </>
  );
}
