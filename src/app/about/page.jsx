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
      <AboutHero />
      <OurTeam />
      <OurApproach />
      <OurPhilosophy/>
      <Footer />
    </div>
  );
};

export default page;
