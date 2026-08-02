import Navbar from "@/components/Navbar/Navbar";
import Hero from "@/components/Hero/Hero";
import PartnerStrip from "@/components/PartnerStrip/PartnerStrip";


export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <PartnerStrip />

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