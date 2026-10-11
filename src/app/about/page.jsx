import AboutHero from "@/components/about/AboutHero";
import InvestmentApproach from "@/components/about/InvestmentApproach";
import InvestmentPhilosophy from "@/components/about/InvestmentPhilosophy";
import LeadershipSection from "@/components/about/LeadershipSection";
import OurApproach from "@/components/about/OurApproach";
import OurPhilosophy from "@/components/about/OurPhilosophy";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

const page = () => {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <AboutHero />
        {/* <InvestmentPhilosophy /> */}
        <InvestmentApproach />
        <OurPhilosophy />
        <OurApproach />
        <LeadershipSection />
      </main>
      <Footer />
    </>
  );
};

export default page;
