import Footer from "@/components/Footer";
import AboutPreview from "@/components/home/AboutPreview";
import CareersPreview from "@/components/home/CareersPreview";
import ContactPreview from "@/components/home/ContactPreview";
import CTA from "@/components/home/CTA";
import WhyChoose from "@/components/home/Features";
import FrameworkSection from "@/components/home/FrameworkSection";
import Hero from "@/components/home/Hero";
import NewsletterPreview from "@/components/home/NewsletterPreview";
import OfferingPreview from "@/components/home/OfferingPreview";
import ServicePartners from "@/components/home/ServicePartners";
import Stats from "@/components/home/Stats";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <Stats />
        <WhyChoose />
        <FrameworkSection />
        {/* <AboutPreview /> */}
        <OfferingPreview />
        <ServicePartners />
        {/* <CareersPreview /> */}
        {/* <NewsletterPreview /> */}
        {/* <ContactPreview /> */}
        <CTA />
      </main>
      <div className="pb-10" aria-hidden="true" />
      <Footer />
    </>
  );
}
