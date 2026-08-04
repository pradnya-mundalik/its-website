"use client";

import { useState } from "react";
import ScrollToTop from "@/utils/ScrollToTop";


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
import Modal from "@/components/ui/Modal/Modal";

import BookDemoForm from "@/components/forms/BookDemoForm";
import QuoteRequestForm from "@/components/forms/QuoteRequestForm";


export default function Home() {
  const [demoOpen, setDemoOpen] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);
  return (
    <>
     <ScrollToTop />
   <Navbar
  onBookDemo={() => setDemoOpen(true)}
  //onQuote={() => setQuoteOpen(true)}
/>

<Hero
  onBookDemo={() => setDemoOpen(true)}
  onQuote={() => setQuoteOpen(true)}
/>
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
      {/* <main
        style={{
          height: "2000px",
          background: "#f8fafc"
        }}
      >
      </main> */}
      <Modal
  isOpen={demoOpen}
  title="Book a Free Demo"
  onClose={() => setDemoOpen(false)}
>
  <BookDemoForm />
</Modal>

<Modal
  isOpen={quoteOpen}
  title="Request a Quote"
  onClose={() => setQuoteOpen(false)}
>
  <QuoteRequestForm />
</Modal>
    </>
  );
}