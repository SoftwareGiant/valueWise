"use client";

import { motion } from "framer-motion";
import {
  GlobeHemisphereWest,
  TrendUp,
  Gauge,
  UsersThree,
  Calculator,
} from "phosphor-react";

const pillars = [
  {
    icon: GlobeHemisphereWest,
    title: "Size of Opportunity",
    description:
      "A large and expanding opportunity size is paramount for sustained growth",
  },
  {
    icon: TrendUp,
    title: "Growth",
    description:
      "Identify businesses which have the capabilities to deliver superior top-line and bottom-line growth",
  },
  {
    icon: Gauge,
    title: "Quality of Growth",
    description:
      "Superior capital efficiency is the backbone to support higher sustained growth and value creation",
  },
  {
    icon: UsersThree,
    title: "Management Quality",
    description:
      "Quality of management is determined primarily by their capital allocation and capital distribution policies",
  },
  {
    icon: Calculator,
    title: "Valuation",
    description:
      "Investment decisions are made based on the understanding of the intrinsic value as well as the relative valuation",
  },
];

const FrameworkSection = () => {
  return (
    <section className="relative overflow-hidden bg-[#FAF6EA] py-24 px-6">

      {/* 🔥 BACKGROUND GLOW */}
      <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[700px] h-[700px] bg-[#1EA64B]/10 blur-[180px] rounded-full"></div>

      <div className="relative z-10 mx-auto max-w-[1200px]">

        {/* ================= HEADING ================= */}
        <div className="max-w-[760px]">

          <h2 className="heading text-[38px] md:text-[56px] leading-[1.1] text-[#0f1f1c]">
            Framework for{" "}
            <span className="text-[#1EA64B]">
              Identifying Winning Ideas
            </span>
          </h2>

          

        </div>

        <p className="mt-6 text-gray-600 text-[18px] leading-relaxed">
           Investment decisions are made based on the following key pillars of Investing.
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
                  className="group relative overflow-hidden rounded-3xl border border-black/10 bg-white/5 p-7 lg:p-5 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-[#1EA64B]/30"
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
                    <h3 className="text-xl lg:text-base font-semibold text-[#0f1f1c] mb-4 lg:mb-3">
                      {pillar.title}
                    </h3>

                    {/* DESC */}
                    <p className="text-sm leading-relaxed text-gray-600">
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