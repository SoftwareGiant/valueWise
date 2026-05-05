import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import FundFeatures from "@/components/offering/FundFeatures";
import OfferingSection from "@/components/offering/OfferingHero";
import PortfolioCharacteristics from "@/components/offering/PortfolioCharacteristics";
import TeamStructure from "@/components/offering/TeamStructure";
import React from "react";

const page = () => {
  return (
    <div>
      <Navbar />
      <main id="main-content">
        <OfferingSection />
        <TeamStructure />
        <PortfolioCharacteristics />
        <FundFeatures />
      </main>
      <Footer />
    </div>
  );
};

export default page;
