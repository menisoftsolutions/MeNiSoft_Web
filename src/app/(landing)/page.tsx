import { HeroSection } from "@/components/hero-section";
import { ProcessSection } from "@/components/process-section";
import { ProductsSection } from "@/components/products-section";
import { ServicesSection } from "@/components/services-section";
import { TestimonialsSection } from "@/components/testimonials-section";
import { TrustedBy } from "@/components/trusted-by";

export default function LandingPage() {
  return (
    <>
      <HeroSection />
      <TrustedBy />
      <ServicesSection />
      <ProcessSection />
      <ProductsSection />
      <TestimonialsSection />
    </>
  );
}
