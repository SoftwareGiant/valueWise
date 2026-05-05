import Careershero from "@/components/careers/Careershero";
import GeneralApplication from "@/components/careers/GeneralApplication";
import OpenPositions from "@/components/careers/OpenPositions";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import React from "react";

const page = () => {
  return (
    <div>
      <Navbar />
      <main id="main-content">
        <Careershero />
        <OpenPositions />
        <GeneralApplication />
      </main>
      <Footer />
    </div>
  );
};

export default page;
