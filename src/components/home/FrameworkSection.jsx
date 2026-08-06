"use client";

import { motion } from "framer-motion";
import {
  GlobeHemisphereWest,
  TrendUp,
  Gauge,
  UsersThree,
  Scales,
} from "phosphor-react";

const pillars = [
  {
    icon: GlobeHemisphereWest,
    title: "Opportunity Size",
    description:
      "Large and expanding markets that can support sustained long-term growth.",
  },
  {
    icon: TrendUp,
    title: "Growth Potential",
    description:
      "Businesses with the ability to deliver consistent growth in revenue and earnings over time.",
  },
  {
    icon: Gauge,
    title: "Growth Quality",
    description:
      "Businesses that convert growth into durable value through strong capital efficiency and profitability.",
  },
  {
    icon: UsersThree,
    title: "Management Quality",
    description:
      "Leadership’s focus on strong governance and disciplined capital allocation.",
  },
  {
    icon: Scales,
    title: "Valuation Discipline",
    description:
      "Investing with a focus on intrinsic value and attractive risk-reward opportunities.",
  },
];

const FrameworkSection = () => {
  return (
    <section className="relative overflow-hidden bg-[#041A18] py-24 px-6">

      {/* 🔥 BACKGROUND GLOW */}
      <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[700px] h-[700px] bg-[#1EA64B]/10 blur-[180px] rounded-full"></div>

      <div className="relative z-10 mx-auto max-w-[1200px]">

        {/* ================= HEADING ================= */}
        <div className="max-w-[760px]">

          <h2 className="heading text-[38px] md:text-[56px] leading-[1.1] text-white">
            Our Framework for{" "}
            <span className="text-[#1EA64B]">
              Identifying Tomorrow’s Winners
            </span>
          </h2>

          

        </div>

        <p className="mt-6 text-gray-400 text-[18px] leading-relaxed">
            We evaluate every investment opportunity through five key tenets
            that guide our search for businesses capable of creating
            sustainable long-term value.
          </p>

        {/* ================= CARDS ================= */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:items-start lg:gap-4">

          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            const isRaised = index % 2 === 0;

            return (
              <div key={index} className={isRaised ? "" : "lg:mt-10"}>
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-7 lg:p-5 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-[#1EA64B]/30"
                >

                  {/* glow */}
                  <div className="absolute -right-10 -top-10 h-[140px] w-[140px] rounded-full bg-[#1EA64B]/10 blur-[80px] transition group-hover:bg-[#1EA64B]/20"></div>

                  <div className="relative z-10">

                    {/* ICON */}
                    <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#1EA64B]/10 border border-[#1EA64B]/10">

                      <Icon
                        size={28}
                        weight="duotone"
                        className="text-[#1EA64B]"
                      />

                    </div>

                    {/* TITLE */}
                    <h3 className="text-xl lg:text-base font-semibold text-white mb-4 lg:mb-3">
                      {pillar.title}
                    </h3>

                    {/* DESC */}
                    <p className="text-sm leading-relaxed text-gray-400">
                      {pillar.description}
                    </p>

                  </div>

                </motion.div>
              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}
export default FrameworkSection