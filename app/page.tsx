import { HeroSection } from "@/components/home/hero-section";
import { HorizontalShowcase } from "@/components/home/horizontal-showcase";
import { FeaturedCollections } from "@/components/home/featured-collections";
import { MarqueeStrip } from "@/components/home/marquee-strip";
import { PhilosophySection } from "@/components/home/philosophy-section";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { CtaSection } from "@/components/home/cta-section";
import { PremiumFooter } from "@/components/layout/premium-footer";

export default function Home() {
  return (
    <main className="relative">
      <HeroSection />
      <MarqueeStrip />
      <HorizontalShowcase />
      <FeaturedCollections />
      <PhilosophySection />
      <TestimonialsSection />
      <CtaSection />
      <PremiumFooter />
    </main>
  );
}

