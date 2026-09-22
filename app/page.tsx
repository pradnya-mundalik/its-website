"use client";

import ScrollToTop from "@/utils/ScrollToTop";
import Navbar from "@/components/Navbar/Navbar";
import Hero from "@/components/Hero/Hero";
import PartnerStrip from "@/components/PartnerStrip/PartnerStrip";
import Solutions from "@/components/Solutions/Solutions";
import Services from "@/components/Services/Services";
import WhyUs from "@/components/WhyUs/WhyUs";
import TechnologyEcosystem from "@/components/TechnologyEcosystem/TechnologyEcosystem";
import AIAssistant from "@/components/AIAssistant/AIAssistant";
import Footer from "@/components/Footer/Footer";
import FadeIn from "@/components/FadeIn/FadeIn";

export default function Home() {
  return (
    <>
      <ScrollToTop />

      <Navbar />

      <Hero />

      <PartnerStrip />

      <FadeIn>
        <Solutions />
      </FadeIn>

      <FadeIn>
        <Services />
      </FadeIn>

      <FadeIn>
        {/* <WhyUs />
         */}
         <TechnologyEcosystem />
      </FadeIn>

      <Footer />

      <AIAssistant />
    </>
  );
}