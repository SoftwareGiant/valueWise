"use client";

import { motion } from "framer-motion";
import { MagnifyingGlass, ShieldCheck, Users } from "phosphor-react";

export default function WhyChoose() {
  return (
    <section className="bg-[#F5F5F5] pt-56  px-6 sm:pt-36 pb-32 sm:pb-36">
      <div className="max-w-[1100px] sm:mx-auto sm:text-center">
        {/* SMALL TITLE */}
        <p className="text-[#1EA64B] text-sm tracking-widest font-medium uppercase">
          Why ValueWise
        </p>

        {/* MAIN HEADING */}
        <h2 className="text-left sm:text-center  heading mt-3 text-[42px] md:text-[56px] font-semibold text-[#1c1c1c]">
          Built on Research. Driven by Discipline.
        </h2>

        {/* underline */}
        <div
          className="w-12 h-[3px] bg-[#1EA64B] sm:mx-auto mt-4 rounded"
          aria-hidden="true"
        ></div>

        {/* CARDS */}
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          {/* CARD 1 */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0 }}
            className="bg-white border rounded-2xl p-8 text-left shadow-sm hover:shadow-lg transition duration-300 hover:-translate-y-1 hover:border-[#1EA64B]/30"
          >
            <div className="w-12 h-12 flex items-center justify-center rounded-full bg-[#1EA64B]/10 mb-6">
              <MagnifyingGlass
                size={26}
                weight="duotone"
                className="text-[#1EA64B]"
                aria-hidden="true"
              />
            </div>

            <h3 className="heading  text-lg font-semibold text-[#1EA64B]">
              Research-Driven
            </h3>

            <p className="mt-3 text-sm text-gray-600 leading-relaxed">
              Identifying high-quality opportunities through bottom-up
              fundamental analysis, disciplined due diligence, and deep market
              research.
            </p>
            {/* 
            <button className="mt-6 text-[#1EA64B] text-sm font-medium flex items-center gap-1 group">
              Learn More →
            </button> */}
          </motion.div>

          {/* CARD 2 */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-white border  rounded-2xl p-8 text-left shadow-sm hover:shadow-lg transition duration-300 hover:-translate-y-1 hover:border-[#1EA64B]/30"
          >
            <div className="w-12 h-12 flex items-center justify-center rounded-full bg-[#1EA64B]/10 mb-6">
              <ShieldCheck
                size={26}
                weight="duotone"
                className="text-[#1EA64B]"
                aria-hidden="true"
              />
            </div>

            <h3 className="heading  text-lg font-semibold text-[#1EA64B]">
              Risk Management
            </h3>

            <p className="mt-3 text-sm text-gray-600 leading-relaxed">
              Defined risk guardrails and prudent portfolio construction to
              preserve capital while optimizing risk-adjusted returns.
            </p>
            {/* 
            <button className="mt-6 text-[#1EA64B] text-sm font-medium flex items-center gap-1">
              Learn More →
            </button> */}
          </motion.div>

          {/* CARD 3 */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white border  rounded-2xl p-8 text-left shadow-sm hover:shadow-lg transition duration-300 hover:-translate-y-1 hover:border-[#1EA64B]/30"
          >
            <div className="w-12 h-12 flex items-center justify-center rounded-full bg-[#1EA64B]/10 mb-6">
              <Users
                size={26}
                weight="duotone"
                className="text-[#1EA64B]"
                aria-hidden="true"
              />
            </div>

            <h3 className="heading text-lg font-semibold text-[#1EA64B]">
              Experienced Leadership
            </h3>

            <p className="body-text mt-3 text-sm text-gray-600 leading-relaxed">
              Led by seasoned investment professionals with experience across
              leading institutions and multiple market cycles.
            </p>

            {/* <button className="mt-6 text-[#1EA64B] text-sm font-medium flex items-center gap-1">
              Learn More →
            </button> */}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
