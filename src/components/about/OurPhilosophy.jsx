"use client";

import { TrendUp, Target, ShieldCheck } from "phosphor-react";

export default function OurPhilosophy() {
  return (
    <section className="relative bg-[#F5F7F6] py-20 px-6">

      <div className="max-w-[1100px] mx-auto">

        {/* 🔥 HEADING */}
      
        <h2 className="heading text-[38px] md:text-[56px] text-[#1EA64B] leading-[1.1]">
         Our Philosophy
          </h2>

        {/* 🔥 CARDS */}
        <div className="mt-10 grid md:grid-cols-3 gap-6">

          {/* CARD 1 */}
          <div className="relative rounded-2xl border border-[#1EA64B]/20 bg-white p-6 shadow-[0_10px_40px_rgba(0,0,0,0.05)] overflow-hidden">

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
          </div>

          {/* CARD 2 */}
          <div className="relative rounded-2xl border border-[#1EA64B]/20 bg-white p-6 shadow-[0_10px_40px_rgba(0,0,0,0.05)] overflow-hidden">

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
          </div>

          {/* CARD 3 */}
          <div className="relative rounded-2xl border border-[#1EA64B]/20 bg-white p-6 shadow-[0_10px_40px_rgba(0,0,0,0.05)] overflow-hidden">

            <div className="absolute -top-10 -right-10 w-[200px] h-[200px] bg-[#1EA64B]/10 blur-[100px] rounded-full" aria-hidden="true"></div>

            <div className="relative z-10">

              <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#1EA64B]/10 mb-4">
                <ShieldCheck size={20} className="text-[#1EA64B]" aria-hidden="true" />
              </div>

              <h3 className="text-[#0f1f1c] font-semibold mb-3">
                Balancing Risk & Reward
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
          </div>

        </div>

      </div>

    </section>
  );
}