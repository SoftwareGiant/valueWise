"use client";

import { TrendUp, Target, ShieldCheck } from "phosphor-react";

export default function OurPhilosophy() {
  return (
    <section className="relative bg-[#F5F7F6] py-20 px-6">

      <div className="max-w-[1100px] mx-auto">

        {/* 🔥 HEADING */}
        <h2 className="heading text-3xl md:text-4xl text-[#0f1f1c] mb-10">
          Our Philosophy
        </h2>

        {/* 🔥 CARDS */}
        <div className="grid md:grid-cols-3 gap-6">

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
                <li>• Focus on businesses capable of generating sustainable and superior return on capital</li>
                <li>• Preference for companies with efficient capital allocation and long-term compounding potential</li>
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
                <li>• Aim to outperform the benchmark over the medium to long term</li>
                <li>• Strong emphasis on downside protection, especially during market drawdowns</li>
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
                <li>• Every investment evaluated through a structured risk–reward framework</li>
                <li>• Portfolio managed within defined internal risk guardrails</li>
              </ul>

            </div>
          </div>

        </div>

      </div>

    </section>
  );
}