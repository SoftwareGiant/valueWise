"use client";

import { ChartLineUp, Stack, Target, ListChecks, WaveSine } from "phosphor-react";

export default function PortfolioCharacteristics() {
  return (
    <section className="relative bg-[#041A18] py-20 px-6 overflow-hidden">

      {/* 🔥 GLOBAL GLOW */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#1EA64B]/10 blur-[160px] rounded-full"></div>

      <div className="relative z-10 max-w-[1100px] mx-auto">

        {/* HEADING */}
        <h2 className="heading text-3xl md:text-4xl text-white mb-12">
          Portfolio Characteristics
        </h2>

        {/* CARDS */}
        <div className="grid md:grid-cols-2 gap-6">

          {/* CARD 1 */}
          <div className="relative rounded-2xl border border-[#1EA64B]/20 bg-gradient-to-br from-[#041A18] to-[#052f26] p-6 overflow-hidden">
            <div className="absolute -top-10 -right-10 w-[180px] h-[180px] bg-[#1EA64B]/20 blur-[100px] rounded-full"></div>

            <div className="relative z-10">
              <ChartLineUp size={22} className="text-[#1EA64B] mb-3" />
              <h3 className="text-white font-semibold mb-2">
                Flexible Market Cap Exposure
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                A flexi-cap portfolio with a strong bias towards mid, small and emerging businesses across sectors where long-term growth potential is significantly under-recognized.
              </p>
            </div>
          </div>

          {/* CARD 2 */}
          <div className="relative rounded-2xl border border-[#1EA64B]/20 bg-gradient-to-br from-[#041A18] to-[#052f26] p-6 overflow-hidden">
            <div className="absolute -top-10 -right-10 w-[180px] h-[180px] bg-[#1EA64B]/20 blur-[100px] rounded-full"></div>

            <div className="relative z-10">
              <Stack size={22} className="text-[#1EA64B] mb-3" />
              <h3 className="text-white font-semibold mb-2">
                Equity Instruments
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                Investments are primarily made in listed equities, with selective exposure to unlisted and pre-IPO opportunities where risk-reward is favourable.
              </p>
            </div>
          </div>

          {/* CARD 3 */}
          <div className="relative rounded-2xl border border-[#1EA64B]/20 bg-gradient-to-br from-[#041A18] to-[#052f26] p-6 overflow-hidden">
            <div className="absolute -top-10 -right-10 w-[180px] h-[180px] bg-[#1EA64B]/20 blur-[100px] rounded-full"></div>

            <div className="relative z-10">
              <Target size={22} className="text-[#1EA64B] mb-3" />
              <h3 className="text-white font-semibold mb-2">
                High Conviction Structure
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                The portfolio follows a concentrated “comet” approach — higher allocation to best ideas complemented by a diversified tail — enabling meaningful alpha generation.
              </p>
            </div>
          </div>

          {/* CARD 4 */}
          <div className="relative rounded-2xl border border-[#1EA64B]/20 bg-gradient-to-br from-[#041A18] to-[#052f26] p-6 overflow-hidden">
            <div className="absolute -top-10 -right-10 w-[180px] h-[180px] bg-[#1EA64B]/20 blur-[100px] rounded-full"></div>

            <div className="relative z-10">
              <ListChecks size={22} className="text-[#1EA64B] mb-3" />
              <h3 className="text-white font-semibold mb-2">
                Focused Portfolio Size
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                Maintains a disciplined portfolio of approximately 30 (±5) carefully selected companies to ensure adequate monitoring and conviction-led allocation.
              </p>
            </div>
          </div>

          {/* CARD 5 (FULL WIDTH) */}
          <div className="md:col-span-2 relative rounded-2xl border border-[#1EA64B]/20 bg-gradient-to-br from-[#041A18] to-[#052f26] p-6 overflow-hidden">
            <div className="absolute -top-10 -right-10 w-[200px] h-[200px] bg-[#1EA64B]/20 blur-[100px] rounded-full"></div>

            <div className="relative z-10">
              <WaveSine size={22} className="text-[#1EA64B] mb-3" />
              <h3 className="text-white font-semibold mb-2">
                Volatility Profile
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                Due to higher exposure towards emerging businesses and concentrated positioning, the portfolio may experience relatively higher interim volatility while targeting superior long-term returns.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}