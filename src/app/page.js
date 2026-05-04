import Footer from "@/components/Footer";
import CTA from "@/components/home/CTA";
import WhyChoose from "@/components/home/Features";
import Hero from "@/components/home/Hero";
import Stats from "@/components/home/Stats";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <div>
      <Navbar />
    <Hero />
    
    <Stats/>
    <WhyChoose/>
    <CTA/>
    <div className="pb-10"/>
    <Footer/>
    </div>
  );
}
