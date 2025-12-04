import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { FeaturesSection } from "@/components/features-section"
import { SocialSection } from "@/components/social-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { PricingSection } from "@/components/pricing-section"
import { BlogSection } from "@/components/blog-section"
import { ConversionSection } from "@/components/conversion-section"
import { ContactSection } from "@/components/contact-section"
import { AboutSection } from "@/components/about-section"
import { Footer } from "@/components/footer"
import { AnimatedBackground } from "@/components/animated-background"

export default function HomePage() {
  return (
    <main className="min-h-screen relative">
      <AnimatedBackground />
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <SocialSection />
      <TestimonialsSection />
      <PricingSection />
      <BlogSection />
      <ConversionSection />
      <ContactSection />
      <AboutSection />
      <Footer />
    </main>
  )
}
