import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { StickyCta } from "@/components/layout/StickyCta";
import { Hero } from "@/sections/landing/Hero";
import { Marquee } from "@/sections/landing/Marquee";
import { Problem } from "@/sections/landing/Problem";
import { RitualVideo } from "@/sections/landing/RitualVideo";
import { HowItWorks } from "@/sections/landing/HowItWorks";
import { Pillars } from "@/sections/landing/Pillars";
import { Gallery } from "@/sections/landing/Gallery";
import { AppPreview } from "@/sections/landing/AppPreview";
import { Journey } from "@/sections/landing/Journey";
import { Pricing } from "@/sections/landing/Pricing";
import { Founder } from "@/sections/landing/Founder";
import { Stories } from "@/sections/landing/Stories";
import { Founding } from "@/sections/landing/Founding";
import { Faq } from "@/sections/landing/Faq";
import { FinalCta } from "@/sections/landing/FinalCta";

/**
 * Landing order follows the buying journey:
 * desire (hero, video) → problem → proof of the experience (ritual, how, pillars, gallery, app)
 * → expected result (journey) → offer (pricing) → trust (founder, stories, FAQ) → final CTA.
 */
export default function Landing() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Problem />
        <RitualVideo />
        <HowItWorks />
        <Pillars />
        <Gallery />
        <AppPreview />
        <Journey />
        <Pricing />
        <Founder />
        <Stories />
        <Founding />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <StickyCta />
    </>
  );
}
