"use client";

import { motion } from "framer-motion";
import { MagnifyingGlass, Target, ShieldCheck } from "phosphor-react";

export default function OurApproach() {
  return (
    <section className="relative bg-white py-20 px-6">

      <div className="max-w-[1100px] mx-auto">

        {/* 🔥 HEADING */}


        <h2 className="heading text-[38px] md:text-[56px] text-[#1EA64B] leading-[1.1]">
          Investment Approach
          </h2>

        <p className="text-gray-600 mt-4 mb-10 text-sm leading-relaxed">
  Our investment approach combines bottom-up stock selection with a focus on exploiting opportunities arising from temporary market dislocations and inefficiencies. This structured approach enables us to navigate varying market conditions while focusing on long-term wealth creation
        </p>

        {/* 🔥 CARDS */}
        <div className="grid gap-6 md:grid-cols-2">

          {/* CARD 1 */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0 }}
            className="relative rounded-2xl border border-[#1EA64B]/20 bg-[#FAF6EA] p-6 shadow-[0_10px_40px_rgba(0,0,0,0.05)] overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-[#1EA64B]/30"
          >

            {/* Glow */}
            <div className="absolute -top-10 -right-10 w-[200px] h-[200px] bg-[#1EA64B]/20 blur-[100px] rounded-full" aria-hidden="true"></div>

            <div className="relative z-10">

              <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#1EA64B]/10 mb-4">
                <MagnifyingGlass size={20} className="text-[#1EA64B]" aria-hidden="true" />
              </div>

              <h3 className="text-[#0f1f1c] font-semibold mb-3">
                Fundamental Approach
              </h3>

              <ul className="text-gray-600 text-sm space-y-2">
                <li className="flex gap-2">
                  <span className="shrink-0">•</span>
                  <span>Bottom-up stock selection driven by in-depth research</span>
                </li>
                <li className="flex gap-2">
                  <span className="shrink-0">•</span>
                  <span>Focus on business quality and margin of safety</span>
                </li>
                <li className="flex gap-2">
                  <span className="shrink-0">•</span>
                  <span>Preference for long-term compounding businesses</span>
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
            className="relative rounded-2xl border border-[#1EA64B]/20 bg-[#FAF6EA] p-6 shadow-[0_10px_40px_rgba(0,0,0,0.05)] overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-[#1EA64B]/30"
          >

            <div className="absolute -top-10 -right-10 w-[200px] h-[200px] bg-[#1EA64B]/20 blur-[100px] rounded-full" aria-hidden="true"></div>

            <div className="relative z-10">

              <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#1EA64B]/10 mb-4">
                <Target size={20} className="text-[#1EA64B]" aria-hidden="true" />
              </div>

              <h3 className="text-[#0f1f1c] font-semibold mb-3">
                Tactical Approach
              </h3>

              <ul className="text-gray-600 text-sm space-y-2">
                <li className="flex gap-2">
                  <span className="shrink-0">•</span>
                  <span>Capture short-term market dislocations</span>
                </li>
                <li className="flex gap-2">
                  <span className="shrink-0">•</span>
                  <span>Flexible allocation across sectors and themes</span>
                </li>
                <li className="flex gap-2">
                  <span className="shrink-0">•</span>
                  <span>Enhance returns with disciplined positioning</span>
                </li>
              </ul>

            </div>

          </motion.div>

          {/* CARD 3 (hidden)
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative rounded-2xl border border-[#1EA64B]/20 bg-[#FAF6EA] p-6 shadow-[0_10px_40px_rgba(0,0,0,0.05)] overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-[#1EA64B]/30"
          >

            <div className="absolute -top-10 -right-10 w-[200px] h-[200px] bg-[#1EA64B]/20 blur-[100px] rounded-full" aria-hidden="true"></div>

            <div className="relative z-10">

              <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#1EA64B]/10 mb-4">
                <ShieldCheck size={20} className="text-[#1EA64B]" aria-hidden="true" />
              </div>

              <h3 className="text-[#0f1f1c] font-semibold mb-3">
                Derivative Approach
              </h3>

              <ul className="text-gray-600 text-sm space-y-2">
                <li className="flex gap-2">
                  <span className="shrink-0">•</span>
                  <span>Used selectively for hedging and protection</span>
                </li>
                <li className="flex gap-2">
                  <span className="shrink-0">•</span>
                  <span>Improve portfolio risk-return profile</span>
                </li>
                <li className="flex gap-2">
                  <span className="shrink-0">•</span>
                  <span>Strict adherence to risk management discipline</span>
                </li>
              </ul>

            </div>

          </motion.div>
          */}

        </div>

      </div>

    </section>
  );
}