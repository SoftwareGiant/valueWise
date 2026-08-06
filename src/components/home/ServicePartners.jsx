"use client";

import Image from "next/image";

const partners = [
  {
    logo: "/servicepartnerlogo/nuvama.jpeg",
    name: "Nuvama",
    role: "Fund Accounting and Custody",
  },
  {
    logo: "/servicepartnerlogo/gandhi_associates.png",
    name: "Gandhi & Associates LLP",
    role: "Auditor and Tax Advisor",
  },
  {
    logo: "/servicepartnerlogo/mitcon.jpeg",
    name: "Mitcon Credentia",
    role: "Trustee",
  },
  {
    logo: "/servicepartnerlogo/Indorient.jpeg",
    name: "Indorient Financial Services",
    role: "Merchant Banker",
  },
  {
    logo: "/servicepartnerlogo/navigate.png",
    name: "Navigate AIF",
    role: "Legal Consultant",
  },
  {
    logo: "/servicepartnerlogo/kfintech.jpeg",
    name: "Kfintech",
    role: "Registrar and Transfer Agent",
  },
];

function PartnerCard({ partner, hidden }) {
  return (
    <div
      aria-hidden={hidden || undefined}
      className="flex w-[240px] shrink-0 flex-col items-center text-center"
    >
      {/* ================= LOGO (alone, no card background) ================= */}
      <div className="flex h-28 w-full items-center justify-center rounded-2xl bg-white p-4 shadow-[0_0_30px_rgba(0,0,0,0.15)]">
        <Image
          src={partner.logo}
          alt={partner.name}
          width={160}
          height={80}
          className="h-full w-full object-contain"
        />
      </div>

      {/* ================= NAME ================= */}
      <div className="mt-6 flex h-[52px] w-full items-center justify-center">
        <h3 className="text-[18px] font-semibold leading-snug text-white">
          {partner.name}
        </h3>
      </div>

      {/* divider */}
      <div className="mt-4 h-[1px] w-16 bg-[#1EA64B]/20"></div>

      {/* ================= ROLE ================= */}
      <div className="mt-4 flex h-[40px] w-full items-start justify-center">
        <p className="text-sm leading-relaxed text-gray-400">
          {partner.role}
        </p>
      </div>
    </div>
  );
}

export default function ServicePartners() {
  return (
    <section className="relative overflow-hidden bg-[#041A18] py-24">
      {/* 🔥 BACKGROUND GLOW */}
      <div className="absolute left-1/2 top-0 -translate-x-1/2 h-[600px] w-[600px] rounded-full bg-[#1EA64B]/10 blur-[180px]"></div>

      {/* ================= HEADING ================= */}
      <div className="relative z-10 mx-auto max-w-[760px] px-6 text-center">
        <h2 className="heading text-[38px] md:text-[56px] leading-[1.1] text-white">
          Our Partners and <span className="text-[#1EA64B]">Associates</span>
        </h2>

        <p className="mt-5 text-[15px] leading-relaxed text-gray-400">
          We collaborate with trusted industry experts to maintain strong
          governance, seamless operations, and institutional excellence.
        </p>
      </div>

      {/* ================= MARQUEE ================= */}
      <div className="relative z-10 mt-16 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
        <div className="flex w-max animate-partners-marquee gap-6 hover:[animation-play-state:paused]">
          {partners.map((partner, index) => (
            <PartnerCard key={`a-${index}`} partner={partner} />
          ))}
          {partners.map((partner, index) => (
            <PartnerCard key={`b-${index}`} partner={partner} hidden />
          ))}
        </div>
      </div>
    </section>
  );
}
