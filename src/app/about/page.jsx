import AboutHero from "@/components/about/AboutHero";
import OurApproach from "@/components/about/OurApproach";
import OurPhilosophy from "@/components/about/OurPhilosophy";
import OurTeam from "@/components/about/OurTeam";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import React from "react";

const page = () => {
  return (
    <div>
      <Navbar />
      <main id="main-content">
        <AboutHero />
        <OurTeam />
        <OurApproach />
        <OurPhilosophy />
      </main>
      <Footer />
    </div>
  );
};

export default page;
