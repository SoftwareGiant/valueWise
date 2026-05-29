import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import FundCTA from "@/components/offering/FundCTA";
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
        {/* <TeamStructure /> */}
        <PortfolioCharacteristics />
        <FundFeatures />
        <FundCTA/>
      </main>
      <Footer />
    </div>
  );
};

export default page;
