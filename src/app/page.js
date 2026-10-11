import Footer from "@/components/Footer";
import CTA from "@/components/home/CTA";
import WhyChoose from "@/components/home/Features";
import FrameworkSection from "@/components/home/FrameworkSection";
import Hero from "@/components/home/Hero";
import OfferingPreview from "@/components/home/OfferingPreview";
import ServicePartners from "@/components/home/ServicePartners";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <WhyChoose />
        <FrameworkSection />
        <OfferingPreview />
        <ServicePartners />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
