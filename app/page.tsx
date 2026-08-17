import Navbar from "@/components/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import HowItWorks from "@/components/sections/HowItWorks";
import Benefits from "@/components/sections/Benefits";
import CTASection from "@/components/sections/CTASection";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="bg-qipuy-bg min-h-screen font-sans selection:bg-qipuy-orange selection:text-white">
      
      {/* Navegación Flotante / Sticky */}
      <Navbar />

      {/* Secciones con IDs para navegación directa */}
      <HeroSection />
      
      <HowItWorks />
      
      <div id="beneficios">
        <Benefits />
      </div>

      <div id="contacto">
        <CTASection />
      </div>

      <Footer />
    </main>
  );
}