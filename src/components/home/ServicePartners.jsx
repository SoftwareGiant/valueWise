"use client";

import Image from "next/image";

// displayWidth is tuned per file so the artwork, not the file with its blank
// padding, looks about as large as the KFintech logo.
const partners = [
  {
    logo: "/servicepartnerlogo/nuvama-light.png",
    displayWidth: 196,
    width: 150,
    height: 39,
    name: "Nuvama",
    role: "Fund Accounting and Custody",
  },
  {
    logo: "/servicepartnerlogo/gandhi_associates.png",
    displayWidth: 232,
    width: 400,
    height: 83,
    name: "Gandhi & Associates LLP",
    role: "Auditor and Tax Advisor",
  },
  {
    logo: "/servicepartnerlogo/mitcon-credentia.png",
    displayWidth: 231,
    width: 643,
    height: 151,
    name: "Mitcon Credentia",
    role: "Trustee",
  },
  {
    logo: "/servicepartnerlogo/indorient-light.png",
    displayWidth: 156,
    width: 200,
    height: 103,
    name: "Indorient Financial Services",
    role: "Merchant Banker",
  },
  {
    logo: "/servicepartnerlogo/navigate.png",
    displayWidth: 246,
    width: 648,
    height: 195,
    name: "Navigate AIF",
    role: "Compliance Advisory",
  },
  {
    logo: "/servicepartnerlogo/kfintech-light.svg",
    displayWidth: 203,
    width: 203,
    height: 41,
    name: "Kfintech",
    role: "Registrar and Transfer Agent",
  },
];

function PartnerCard({ partner, hidden }) {
  return (
    <div
      aria-hidden={hidden || undefined}
      className="flex w-[280px] shrink-0 flex-col items-center text-center"
    >
      {/* ================= LOGO =================
          No card: the logo sits straight on the section. The wrapper repeats
          the section beige so mix-blend-multiply can turn the white
          background baked into the JPEG logos into beige (the marquee's
          transform isolates blending from the section itself). */}
      <div className="flex h-28 w-full items-center justify-center bg-[#FAF6EA] px-4">
        <Image
          src={partner.logo}
          alt={partner.name}
          width={partner.width}
          height={partner.height}
          style={{ width: partner.displayWidth }}
          className="h-auto max-w-full mix-blend-multiply"
        />
      </div>

      {/* ================= NAME ================= */}
      <div className="mt-6 flex min-h-[52px] w-full items-center justify-center">
        <h3 className="text-[20px] font-semibold leading-snug text-[#0f1f1c]">
          {partner.name}
        </h3>
      </div>

      {/* divider */}
      <div className="mt-4 h-[1px] w-16 bg-[#1EA64B]/20"></div>

      {/* ================= ROLE ================= */}
      <div className="mt-4 flex min-h-[40px] w-full items-start justify-center">
        <p className="text-base leading-relaxed text-gray-600">
          {partner.role}
        </p>
      </div>
    </div>
  );
}

export default function ServicePartners() {
  return (
    <section className="relative overflow-hidden bg-[#FAF6EA] py-24">

      {/* ================= HEADING ================= */}
      <div className="relative z-10 mx-auto max-w-[760px] px-6 text-center">
        <h2 className="heading text-[38px] md:text-[56px] leading-[1.1] text-[#0f1f1c]">
          Our Partners and <span className="text-[#1EA64B]">Associates</span>
        </h2>

        <p className="mt-5 text-[17px] leading-relaxed lg:text-[18px] text-gray-600">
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
