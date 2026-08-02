import Navbar from "@/components/Navbar/Navbar";
import Hero from "@/components/Hero/Hero";
import PartnerStrip from "@/components/PartnerStrip/PartnerStrip";
import Solutions from "@/components/Solutions/Solutions";
import Services from "@/components/Services/Services";




export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <PartnerStrip />
      <Solutions />
      <Services />

      <main
        style={{
          height: "2000px",
          background: "#f8fafc"
        }}
      >
      </main>
    </>
  );
}