import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { StickyCta } from "@/components/layout/StickyCta";
import { Hero } from "@/sections/landing/Hero";
import { WhatIs } from "@/sections/landing/WhatIs";
import { Marquee } from "@/sections/landing/Marquee";
import { Problem } from "@/sections/landing/Problem";
import { SkinConnection } from "@/sections/landing/SkinConnection";
import { PhotoRoutine } from "@/sections/landing/PhotoRoutine";
import { HowItWorks } from "@/sections/landing/HowItWorks";
import { Pillars } from "@/sections/landing/Pillars";
import { Testimonials } from "@/sections/landing/Testimonials";
import { AppPreview } from "@/sections/landing/AppPreview";
import { Gallery } from "@/sections/landing/Gallery";
import { Journey } from "@/sections/landing/Journey";
import { Pricing } from "@/sections/landing/Pricing";
import { Founder } from "@/sections/landing/Founder";
import { Stories } from "@/sections/landing/Stories";
import { Founding } from "@/sections/landing/Founding";
import { Faq } from "@/sections/landing/Faq";
import { FinalCta } from "@/sections/landing/FinalCta";
import { LeadPopup } from "@/sections/landing/LeadPopup";

/**
 * Order follows the buying journey:
 * promise → what it is (+ app) → identification → why face + body → the deliverable (real photos)
 * → how / routines → proof (testimonials) → the app → result over a month → offer → trust → CTA.
 */
export default function Landing() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <WhatIs />
        <Marquee />
        <Problem />
        <SkinConnection />
        <PhotoRoutine />
        <HowItWorks />
        <Pillars />
        <Testimonials />
        <AppPreview />
        <Gallery />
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
      <LeadPopup />
    </>
  );
}
