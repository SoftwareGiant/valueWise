"use client";

import { motion } from "framer-motion";
import {
  MagnifyingGlass,
  Funnel,
  Stack,
  ShieldCheck,
} from "phosphor-react";

const steps = [
  {
    icon: MagnifyingGlass,
    title: "Research",
    description:
      "Comprehensive fundamental research to identify businesses with durable competitive advantages",
  },
  {
    icon: Funnel,
    title: "Selection",
    description:
      "Evaluating management quality, growth potential, capital efficiency, and valuation",
  },
  {
    icon: Stack,
    title: "Portfolio Construction",
    description:
      "Focused portfolio of high-conviction opportunities across market capitalizations and sectors with a small tail for tactical bets",
  },
  {
    icon: ShieldCheck,
    title: "Risk Management",
    description:
      "Portfolio construction governed by disciplined internal risk guardrails and active monitoring",
  },
];

export default function InvestmentApproach() {
  return (
    <section className="relative overflow-hidden bg-white py-24 px-6">

      <div className="relative z-10 mx-auto max-w-[1200px]">
        {/* Heading */}
        <div className="max-w-[780px]">
          <h2 className="heading  text-[38px] md:text-[56px] leading-[1.1] text-[#1EA64B]">
            INVESTMENT PROCESS
          </h2>

          
        </div>

        <p className="mt-6 text-pretty text-[17px] leading-relaxed lg:text-[18px] text-gray-600">
            Our investment process follows a structured framework aimed at
            identifying quality opportunities while maintaining discipline in
            portfolio management
          </p>

        {/* Desktop Flow */}
        <div className="mt-20 hidden lg:flex items-stretch justify-center">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div key={index} className="group relative flex-1 max-w-[300px]">
                {/* Arrow Shape */}
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="
                  relative h-full min-h-[320px]
                  box-white
                  border border-[#1EA64B]/20
                  transition-all duration-300
                  hover:-translate-y-2
                  hover:border-[#1EA64B]/40
                  "
                  style={{
                    clipPath:
                      index !== steps.length
                        ? "polygon(0 0, 85% 0, 100% 50%, 85% 100%, 0 100%, 8% 50%)"
                        : "polygon(0 0, 100% 0, 100% 100%, 0 100%, 8% 50%)",
                  }}
                >

                  <div className="relative z-10 p-8 text-center flex flex-col items-center h-full">
                    {/* Number */}

                    {/* Icon */}
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#1EA64B]/10 border border-[#1EA64B]/20">
                      <Icon
                        size={32}
                        weight="duotone"
                        className="text-[#1EA64B]"
                      />
                    </div>

                    {/* Title */}
                    <h3 className="mt-6 flex min-h-[3.5rem] items-center justify-center text-xl font-semibold leading-7 text-[#0f1f1c]">
                      {step.title}
                    </h3>

                    <div className="mt-4 h-[2px] w-12 bg-[#1EA64B]/30" />

                    {/* Description */}
                    <p className="mt-5 text-base leading-relaxed text-gray-600">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>

        {/* Mobile */}
        <div className="mt-14 lg:hidden space-y-5">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative rounded-3xl border border-[#1EA64B]/20 box-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#1EA64B]/40"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#1EA64B]/10 border border-[#1EA64B]/20">
                    <Icon
                      size={28}
                      weight="duotone"
                      className="text-[#1EA64B]"
                    />
                  </div>

                  <div>
                    <div className="text-[#1EA64B] text-sm font-medium">
                      STEP 0{index + 1}
                    </div>

                    <h3 className="text-xl text-[#0f1f1c] font-semibold">{step.title}</h3>
                  </div>
                </div>

                <p className="mt-4 text-base leading-relaxed text-gray-600">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
