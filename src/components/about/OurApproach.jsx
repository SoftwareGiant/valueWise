"use client";

import { TrendUp, Target, ShieldCheck } from "phosphor-react";

export default function OurApproach() {
  return (
    <section className="relative bg-[#041A18] py-20 px-6">

      <div className="max-w-[1100px] mx-auto">

        {/* 🔥 HEADING */}
        <h2 className="heading text-3xl md:text-4xl text-white mb-4">
          Our Approach
        </h2>

        <p className="text-gray-300 max-w-[700px] mb-10 text-sm leading-relaxed">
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
                <li>• Bottom-up stock selection driven by in-depth research</li>
                <li>• Focus on business quality and margin of safety</li>
                <li>• Preference for long-term compounding businesses</li>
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
                <li>• Capture short-term market dislocations</li>
                <li>• Flexible allocation across sectors and themes</li>
                <li>• Enhance returns with disciplined positioning</li>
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
                <li>• Used selectively for hedging and protection</li>
                <li>• Improve portfolio risk-return profile</li>
                <li>• Strict adherence to risk management discipline</li>
              </ul>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}