"use client";

import { useEffect } from "react";

import ScrollToTop from "@/utils/ScrollToTop";
import { scrollToSection } from "@/utils/scrollToSection";

import Navbar from "@/components/Navbar/Navbar";
import Hero from "@/components/Hero/Hero";
import PartnerStrip from "@/components/PartnerStrip/PartnerStrip";
import Solutions from "@/components/Solutions/Solutions";
import Services from "@/components/Services/Services";
import WhyUs from "@/components/WhyUs/WhyUs";
import AIAssistant from "@/components/AIAssistant/AIAssistant";
import DemoCTA from "@/components/DemoCTA/DemoCTA";
import QuoteForm from "@/components/QuoteForm/QuoteForm";
import Footer from "@/components/Footer/Footer";
import FadeIn from "@/components/FadeIn/FadeIn";

export default function Home() {
  useEffect(() => {
    const section = sessionStorage.getItem("scrollTo");

    if (section) {
      sessionStorage.removeItem("scrollTo");

      setTimeout(() => {
        scrollToSection(section);
      }, 100);
    }
  }, []);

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
        <WhyUs />
      </FadeIn>

      <FadeIn>
        <DemoCTA />
      </FadeIn>

      <FadeIn>
        <QuoteForm />
      </FadeIn>

      <Footer />

      <AIAssistant />
    </>
  );
}