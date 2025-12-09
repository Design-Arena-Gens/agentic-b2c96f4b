import Hero from "@/components/sections/Hero";
import TrustSignals from "@/components/sections/TrustSignals";
import GrowthFormula from "@/components/sections/GrowthFormula";
import Process from "@/components/sections/Process";
import Offer from "@/components/sections/Offer";
import Testimonials from "@/components/sections/Testimonials";
import LeadCapture from "@/components/sections/LeadCapture";
import FAQ from "@/components/sections/FAQ";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="flex flex-col gap-0">
      <Hero />
      <TrustSignals />
      <GrowthFormula />
      <Process />
      <Offer />
      <Testimonials />
      <LeadCapture />
      <FAQ />
      <Footer />
    </main>
  );
}
