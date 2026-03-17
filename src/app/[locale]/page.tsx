import HeroSection from "@/components/landing/HeroSection";
import PlatformCoverage from "@/components/landing/PlatformCoverage";
import HowItWorks from "@/components/landing/HowItWorks";
import TemplateShowcase from "@/components/landing/TemplateShowcase";
import Comparison from "@/components/landing/Comparison";
import CTASection from "@/components/landing/CTASection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <PlatformCoverage />
      <HowItWorks />
      <TemplateShowcase />
      <Comparison />
      <CTASection />
    </>
  );
}
