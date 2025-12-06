import Header from "@/components/Header";
import Hero from "@/components/Hero";
import IntroSection from "@/components/IntroSection";
import TrustStrip from "@/components/TrustStrip";
import PracticeAreas from "@/components/PracticeAreas";
import FAQSection from "@/components/FAQSection";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import MobileCallBar from "@/components/MobileCallBar";

const Index = () => {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <IntroSection />
      <TrustStrip />
      <PracticeAreas />
      <FAQSection />
      <ContactForm />
      <Footer />
      <MobileCallBar />
      
      {/* Spacer for mobile call bar */}
      <div className="h-16 md:hidden" />
    </main>
  );
};

export default Index;
