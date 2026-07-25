"use client";

import { TrendUp, Target, ShieldCheck } from "phosphor-react";

export default function OurApproach() {
  return (
    <section className="relative bg-[#041A18] py-20 px-6">

      <div className="max-w-[1100px] mx-auto">

        {/* 🔥 HEADING */}
        

        <h2 className="heading text-[38px] md:text-[56px] text-[#1EA64B] leading-[1.1]">
          Our Approach
          </h2>

        <p className="text-gray-300 mt-4 mb-10 text-sm leading-relaxed">
  Our investment approach combines bottom-up stock selection with a focus on exploiting opportunities arising from temporary market dislocations and inefficiencies. This structured approach enables us to navigate varying market conditions while focusing on long-term wealth creation
        </p>

        {/* 🔥 CARDS */}
        <div className="grid md:grid-cols-3 gap-6">

          {/* CARD 1 */}
          <div className="relative rounded-2xl border border-[#1EA64B]/20 bg-gradient-to-br from-[#041A18] to-[#052f26] p-6 overflow-hidden">

            {/* Glow */}
            <div className="absolute -top-10 -right-10 w-[200px] h-[200px] bg-[#1EA64B]/20 blur-[100px] rounded-full" aria-hidden="true"></div>

            <div className="relative z-10">

              <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#1EA64B]/10 mb-4">
                <TrendUp size={20} className="text-[#1EA64B]" aria-hidden="true" />
              </div>

              <h3 className="text-white font-semibold mb-3">
                Fundamental Approach
              </h3>

              <ul className="text-gray-300 text-sm space-y-2">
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

          </div>

          {/* CARD 2 */}
          <div className="relative rounded-2xl border border-[#1EA64B]/20 bg-gradient-to-br from-[#041A18] to-[#052f26] p-6 overflow-hidden">

            <div className="absolute -top-10 -right-10 w-[200px] h-[200px] bg-[#1EA64B]/20 blur-[100px] rounded-full" aria-hidden="true"></div>

            <div className="relative z-10">

              <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#1EA64B]/10 mb-4">
                <Target size={20} className="text-[#1EA64B]" aria-hidden="true" />
              </div>

              <h3 className="text-white font-semibold mb-3">
                Tactical Approach
              </h3>

              <ul className="text-gray-300 text-sm space-y-2">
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

          </div>

          {/* CARD 3 */}
          <div className="relative rounded-2xl border border-[#1EA64B]/20 bg-gradient-to-br from-[#041A18] to-[#052f26] p-6 overflow-hidden">

            <div className="absolute -top-10 -right-10 w-[200px] h-[200px] bg-[#1EA64B]/20 blur-[100px] rounded-full" aria-hidden="true"></div>

            <div className="relative z-10">

              <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#1EA64B]/10 mb-4">
                <ShieldCheck size={20} className="text-[#1EA64B]" aria-hidden="true" />
              </div>

              <h3 className="text-white font-semibold mb-3">
                Derivative Approach
              </h3>

              <ul className="text-gray-300 text-sm space-y-2">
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

          </div>

        </div>

      </div>

    </section>
  );
}