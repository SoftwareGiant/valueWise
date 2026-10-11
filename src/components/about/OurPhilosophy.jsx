"use client";

import { motion } from "framer-motion";
import { TrendUp, Target, ShieldCheck } from "phosphor-react";

export default function OurPhilosophy() {
  return (
    <section className="relative bg-[#FAF6EA] py-20 px-6">

      <div className="max-w-[1100px] mx-auto">

        {/* 🔥 HEADING */}
      
        <h2 className="heading text-[38px] md:text-[56px] text-[#1EA64B] leading-[1.1]">
         Investment Philosophy
          </h2>

        {/* 🔥 CARDS */}
        <div className="mt-10 grid md:grid-cols-3 gap-6">

          {/* CARD 1 */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0 }}
            className="relative rounded-2xl border border-[#1EA64B]/20 bg-white p-6 shadow-[0_10px_40px_rgba(0,0,0,0.05)] overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-[#1EA64B]/30"
          >

            {/* Soft Glow */}
            <div className="absolute -top-10 -right-10 w-[200px] h-[200px] bg-[#1EA64B]/10 blur-[100px] rounded-full" aria-hidden="true"></div>

            <div className="relative z-10">

              <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#1EA64B]/10 mb-4">
                <TrendUp size={20} className="text-[#1EA64B]" aria-hidden="true" />
              </div>

              <h3 className="text-[#0f1f1c] font-semibold mb-3">
                Return on Capital
              </h3>

              <ul className="text-gray-600 text-sm space-y-2">
                <li className="flex gap-2">
                  <span className="shrink-0">•</span>
                  <span>Focus on businesses capable of generating sustainable and superior return on capital</span>
                </li>
                <li className="flex gap-2">
                  <span className="shrink-0">•</span>
                  <span>Preference for companies with efficient capital allocation and long-term compounding potential</span>
                </li>
              </ul>

            </div>
          </motion.div>

          {/* CARD 2 */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative rounded-2xl border border-[#1EA64B]/20 bg-white p-6 shadow-[0_10px_40px_rgba(0,0,0,0.05)] overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-[#1EA64B]/30"
          >

            <div className="absolute -top-10 -right-10 w-[200px] h-[200px] bg-[#1EA64B]/10 blur-[100px] rounded-full" aria-hidden="true"></div>

            <div className="relative z-10">

              <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#1EA64B]/10 mb-4">
                <Target size={20} className="text-[#1EA64B]" aria-hidden="true" />
              </div>

              <h3 className="text-[#0f1f1c] font-semibold mb-3">
                Outperformance
              </h3>

              <ul className="text-gray-600 text-sm space-y-2">
                <li className="flex gap-2">
                  <span className="shrink-0">•</span>
                  <span>Aim to outperform the benchmark over the medium to long term</span>
                </li>
                <li className="flex gap-2">
                  <span className="shrink-0">•</span>
                  <span>Strong emphasis on downside protection, especially during market drawdowns</span>
                </li>
              </ul>

            </div>
          </motion.div>

          {/* CARD 3 */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative rounded-2xl border border-[#1EA64B]/20 bg-white p-6 shadow-[0_10px_40px_rgba(0,0,0,0.05)] overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-[#1EA64B]/30"
          >

            <div className="absolute -top-10 -right-10 w-[200px] h-[200px] bg-[#1EA64B]/10 blur-[100px] rounded-full" aria-hidden="true"></div>

            <div className="relative z-10">

              <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#1EA64B]/10 mb-4">
                <ShieldCheck size={20} className="text-[#1EA64B]" aria-hidden="true" />
              </div>

              <h3 className="text-[#0f1f1c] font-semibold mb-3">
                Balancing Risk and Reward
              </h3>

              <ul className="text-gray-600 text-sm space-y-2">
                <li className="flex gap-2">
                  <span className="shrink-0">•</span>
                  <span>Every investment evaluated through a structured risk–reward framework</span>
                </li>
                <li className="flex gap-2">
                  <span className="shrink-0">•</span>
                  <span>Portfolio managed within defined internal risk guardrails</span>
                </li>
              </ul>

            </div>
          </motion.div>

        </div>

      </div>

    </section>
  );
}