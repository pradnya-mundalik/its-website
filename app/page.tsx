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





export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <PartnerStrip />
      <Solutions />
      <Services />
      <WhyUs />
      {/* <AIAssistant /> */}
      <DemoCTA />
      <QuoteForm />
      <Footer />
      <AIAssistant />
      {/* <main
        style={{
          height: "2000px",
          background: "#f8fafc"
        }}
      >
      </main> */}
    </>
  );
}