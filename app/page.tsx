"use client";

import Navbar from "@/components/Navbar/Navbar";
import Hero from "@/components/Hero/Hero";
import PartnerStrip from "@/components/PartnerStrip/PartnerStrip";
import Solutions from "@/components/Solutions/Solutions";
import Services from "@/components/Services/Services";
import WhyUs from "@/components/WhyUs/WhyUs";
import DemoCTA from "@/components/DemoCTA/DemoCTA";
import Footer from "@/components/Footer/Footer";
import AIAssistant from "@/components/AIAssistant/AIAssistant";
import ScrollToTop from "@/utils/ScrollToTop";

export default function Home() {
  return (
    <>
      <ScrollToTop />

      <Navbar />

      <main>
        <Hero />

        <PartnerStrip />

        <Solutions />

        <Services />

        <WhyUs />

        <DemoCTA />
      </main>

      <Footer />

      <AIAssistant />
    </>
  );
}