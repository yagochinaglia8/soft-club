import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/sections/landing/Hero";
import { Problem } from "@/sections/landing/Problem";
import { HowItWorks } from "@/sections/landing/HowItWorks";
import { Pillars } from "@/sections/landing/Pillars";
import { AppPreview } from "@/sections/landing/AppPreview";
import { Pricing } from "@/sections/landing/Pricing";
import { Founding } from "@/sections/landing/Founding";
import { Faq } from "@/sections/landing/Faq";
import { FinalCta } from "@/sections/landing/FinalCta";

export default function Landing() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <HowItWorks />
        <Pillars />
        <AppPreview />
        <Pricing />
        <Founding />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
