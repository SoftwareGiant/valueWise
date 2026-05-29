"use client";

import {
  Calculator,
  ShieldCheck,
  Scales,
  Buildings,
  Briefcase,
  Files,
} from "phosphor-react";

const partners = [
  {
    icon: Calculator,
    name: "Nuvama",
    role: "Fund Accounting & Custody",
  },
  {
    icon: Files,
    name: "Gandhi & Associates LLP",
    role: "Auditor & Tax Advisor",
  },
  {
    icon: ShieldCheck,
    name: "Mitcon Credentia",
    role: "Trustee",
  },
  {
    icon: Briefcase,
    name: "Indorient Financial Services",
    role: "Merchant Banker",
  },
  {
    icon: Scales,
    name: "Foram Shah & Associates",
    role: "Legal Consultant",
  },
  {
    icon: Buildings,
    name: "Kfintech",
    role: "Registrar and Transfer Agent",
  },
];

export default function ServicePartners() {
  return (
    <section className="relative overflow-hidden bg-[#041A18] py-24 px-6">

      {/* 🔥 BACKGROUND GLOW */}
      <div className="absolute left-1/2 top-0 -translate-x-1/2 h-[600px] w-[600px] rounded-full bg-[#1EA64B]/10 blur-[180px]"></div>

      <div className="relative z-10 mx-auto max-w-[1200px]">

        {/* ================= HEADING ================= */}
        <div className="mx-auto max-w-[760px] text-center">

          <p className="mb-4 text-sm tracking-[3px] text-[#1EA64B]">
            OUR NETWORK
          </p>

          <h2 className="heading text-[38px] md:text-[56px] leading-[1.1] text-white">
            Our Partners &{" "}
            <span className="text-[#1EA64B]">
              Associations
            </span>
          </h2>

          <p className="mt-5 text-[15px] leading-relaxed text-gray-400">
            Collaborating with trusted institutions and industry experts to
            maintain strong governance, seamless operations, and institutional
            excellence.
          </p>

        </div>

        {/* ================= GRID ================= */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {partners.map((partner, index) => {
            const Icon = partner.icon;

            return (
              <div
                key={index}
                className="group relative overflow-hidden rounded-[30px] border border-white/10 bg-gradient-to-br from-[#052824] to-[#041A18] p-8 transition duration-300 hover:-translate-y-2 hover:border-[#1EA64B]/30"
              >

                {/* 🔥 HOVER GLOW */}
                <div className="absolute -right-10 -top-10 h-[180px] w-[180px] rounded-full bg-[#1EA64B]/10 blur-[90px] opacity-0 transition duration-300 group-hover:opacity-100"></div>

                {/* 🔥 BORDER LIGHT */}
                <div className="absolute inset-0 rounded-[30px] border border-[#1EA64B]/5"></div>

                <div className="relative z-10 text-center">

                  {/* ================= ICON ================= */}
                  <div className="mx-auto mb-7 flex h-20 w-20 items-center justify-center rounded-3xl border border-[#1EA64B]/10 bg-[#1EA64B]/10 backdrop-blur-xl">

                    <Icon
                      size={38}
                      weight="duotone"
                      className="text-[#1EA64B]"
                    />

                  </div>

                  {/* ================= NAME ================= */}
                  <h3 className="text-[22px] font-semibold leading-snug text-white">
                    {partner.name}
                  </h3>

                  {/* divider */}
                  <div className="mx-auto mt-5 h-[1px] w-16 bg-[#1EA64B]/20"></div>

                  {/* ================= ROLE ================= */}
                  <p className="mt-5 text-sm leading-relaxed text-gray-400">
                    {partner.role}
                  </p>

                </div>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}