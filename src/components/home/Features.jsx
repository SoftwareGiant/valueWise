"use client";

import { motion } from "framer-motion";
import { ChartLineUp, Scales, Trophy } from "phosphor-react";

export default function WhyChoose() {
  return (
    <section className="bg-white px-6 pt-24 pb-24 sm:pt-24 sm:pb-28">
      <div className="max-w-[1100px] sm:mx-auto sm:text-center">
        {/* SMALL TITLE */}
        

        {/* MAIN HEADING */}
        <h2 className="heading text-left text-[42px] font-semibold text-[#1c1c1c] sm:text-center md:text-[56px]">
          Investment Philosophy
        </h2>

        {/* underline */}
        <div
          className="w-12 h-[3px] bg-[#1EA64B] sm:mx-auto mt-4 rounded"
          aria-hidden="true"
        ></div>

        {/* CARDS */}
        <div className="grid md:grid-cols-3 gap-6 mt-10">
          {/* CARD 1 */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0 }}
            className="bg-[#FAF6EA] border rounded-2xl p-8 text-left shadow-sm hover:shadow-lg transition duration-300 hover:-translate-y-1 hover:border-[#1EA64B]/30"
          >
            <div className="w-12 h-12 flex items-center justify-center rounded-full bg-[#1EA64B]/10 mb-6">
              <ChartLineUp
                size={26}
                weight="duotone"
                className="text-[#1EA64B]"
                aria-hidden="true"
              />
            </div>

            <h3 className="heading  text-lg font-semibold text-[#1EA64B]">
              Return on Capital
            </h3>

            <p className="mt-3 text-sm text-gray-600 leading-relaxed">
              We aim to generate sustained compounding returns over the medium
              to long term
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
            className="bg-[#FAF6EA] border  rounded-2xl p-8 text-left shadow-sm hover:shadow-lg transition duration-300 hover:-translate-y-1 hover:border-[#1EA64B]/30"
          >
            <div className="w-12 h-12 flex items-center justify-center rounded-full bg-[#1EA64B]/10 mb-6">
              <Trophy
                size={26}
                weight="duotone"
                className="text-[#1EA64B]"
                aria-hidden="true"
              />
            </div>

            <h3 className="heading  text-lg font-semibold text-[#1EA64B]">
              Outperformance
            </h3>

            <p className="mt-3 text-sm text-gray-600 leading-relaxed">
              We strive to outperform the benchmark over the medium to long
              term, especially during market drawdowns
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
            className="bg-[#FAF6EA] border  rounded-2xl p-8 text-left shadow-sm hover:shadow-lg transition duration-300 hover:-translate-y-1 hover:border-[#1EA64B]/30"
          >
            <div className="w-12 h-12 flex items-center justify-center rounded-full bg-[#1EA64B]/10 mb-6">
              <Scales
                size={26}
                weight="duotone"
                className="text-[#1EA64B]"
                aria-hidden="true"
              />
            </div>

            <h3 className="heading text-lg font-semibold text-[#1EA64B]">
              Balancing Risk and Reward
            </h3>

            <p className="body-text mt-3 text-sm text-gray-600 leading-relaxed">
              Investment ideas are evaluated from a risk-reward viewpoint, and
              the portfolio is managed based on internal risk guardrails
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
