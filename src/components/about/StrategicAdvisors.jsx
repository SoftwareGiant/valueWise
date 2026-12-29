"use client";

import AdvisorCard from "./AdvisorCard.jsx";

const advisors = [
  {
    image: "/about/sunil.jpg",
    name: "Sunil Subramaniam",
    title: "Strategic Advisor",
    experience: "40+ Years in Financial Services",
    description:
      "Sunil Subramaniam is a respected asset management veteran. As Managing Director of Sundaram Mutual Fund, he spearheaded the firm's growth from an AUM of ₹2,256 crore to over ₹80,000 crore. He has served as a member of SEBI's Mutual Fund Advisory Board and has held senior leadership roles at SBI, United India Insurance, American Express, and Bank of America. He has been recognised as one of Asia's Most Promising Business Leaders by the Economic Times for five consecutive years",
  },
  {
    image: "/about/mamta.jpg",
    name: "Dr. (h.c.) Adv. CS Mamta Binani",
    title: "Strategic Advisor",
    experience: "28+ Years of Multidisciplinary Experience",
    description:
      "Dr. Mamta Binani is a nationally renowned figure in corporate governance, insolvency resolution, and MSME development. She served as National President of the Institute of Company Secretaries of India (ICSI) in 2016 and holds the distinction of being India's first Registered Insolvency Professional. She serves as an Independent Director on the boards of prominent corporates including Emami, Balrampur Chini, Evonith Steels, Rupa & Company, and Linc Pen. She is a multi-award winner for professional excellence and thought leadership in governance",
  },
];

export default function StrategicAdvisors() {
  return (
    <div className="mt-20 space-y-8">
      <h3 className="heading text-[32px] md:text-[40px] text-[#0f1f1c]">Strategic Advisors</h3>

      {advisors.map((advisor, index) => (
        <AdvisorCard key={advisor.name} {...advisor} index={index} />
      ))}
    </div>
  );
}
