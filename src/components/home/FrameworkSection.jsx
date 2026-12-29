"use client";

import { motion } from "framer-motion";
import {
  GlobeHemisphereWest,
  TrendUp,
  Medal,
  UsersThree,
  Calculator,
} from "phosphor-react";

const pillars = [
  {
    icon: GlobeHemisphereWest,
    title: "Size of Opportunity",
    description:
      "Large and expanding opportunity size is paramount for sustained growth",
      
  },
  {
    icon: TrendUp,
    title: "Growth",
    description:
      "Identify businesses which have the capabilities to deliver strong top-line and bottom-line growth",
  },
  {
    icon: Medal,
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


      <div className="relative z-10 mx-auto max-w-[1200px]">

        {/* ================= HEADING ================= */}
        <div className="sm:text-center">

          <h2 className="heading text-balance text-[38px] md:text-[56px] lg:whitespace-nowrap lg:text-[clamp(52px,5vw,56px)] leading-[1.1] text-[#0f1f1c]">
            Framework for{" "}
            <span className="text-[#1EA64B]">
              Identifying Winning Ideas
            </span>
          </h2>

          

        </div>

        <p className="mt-6 text-gray-600 text-[17px] leading-relaxed lg:text-[18px] sm:text-center">
           Investment decisions are made based on the following key pillars of Investing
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
                  className="box-white border rounded-2xl p-8 lg:p-5 text-left shadow-sm hover:shadow-lg transition duration-300 hover:-translate-y-1 hover:border-[#1EA64B]/30"
                >


                  <div className="relative z-10">

                    {/* ICON */}
                    <div className="w-12 h-12 flex items-center justify-center rounded-full bg-[#1EA64B]/10 mb-6">

                      <Icon
                        size={26}
                        weight="duotone"
                        className="text-[#1EA64B]"
                      />

                    </div>

                    {/* TITLE */}
                    <h3 className="heading text-xl font-semibold text-[#1EA64B]">
                      {pillar.title}
                    </h3>

                    {/* DESC */}
                    <p className="mt-3 text-base lg:text-[15px] xl:text-base text-gray-600 leading-relaxed">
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