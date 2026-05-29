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
      <div className="grid gap-5 md:grid-cols-2">
  {/* CARD 1 */}
  <div className="rounded-2xl border border-[#1EA64B]/15 bg-[#05221d] p-6">
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1EA64B]/10">
        <ChartLineUp size={20} className="text-[#1EA64B]" />
      </div>

      <h3 className="text-lg font-semibold text-white">
        Flexible Market Cap Exposure
      </h3>
    </div>

    <p className="mt-4 text-sm leading-relaxed text-gray-300">
      A flexi-cap portfolio with a strong bias towards mid, small and emerging
      businesses across sectors where long-term growth potential is
      significantly under-recognized.
    </p>
  </div>

  {/* CARD 2 */}
  <div className="rounded-2xl border border-[#1EA64B]/15 bg-[#05221d] p-6">
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1EA64B]/10">
        <Stack size={20} className="text-[#1EA64B]" />
      </div>

      <h3 className="text-lg font-semibold text-white">
        Equity Instruments
      </h3>
    </div>

    <p className="mt-4 text-sm leading-relaxed text-gray-300">
      Investments are primarily made in listed equities, with selective
      exposure to unlisted and pre-IPO opportunities where risk-reward is
      favourable.
    </p>
  </div>

  {/* CARD 3 */}
  <div className="rounded-2xl border border-[#1EA64B]/15 bg-[#05221d] p-6">
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1EA64B]/10">
        <Target size={20} className="text-[#1EA64B]" />
      </div>

      <h3 className="text-lg font-semibold text-white">
        High Conviction Structure
      </h3>
    </div>

    <p className="mt-4 text-sm leading-relaxed text-gray-300">
      The portfolio follows a concentrated “comet” approach — higher allocation
      to best ideas complemented by a diversified tail — enabling meaningful
      alpha generation.
    </p>
  </div>

  {/* CARD 4 */}
  <div className="rounded-2xl border border-[#1EA64B]/15 bg-[#05221d] p-6">
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1EA64B]/10">
        <ListChecks size={20} className="text-[#1EA64B]" />
      </div>

      <h3 className="text-lg font-semibold text-white">
        Focused Portfolio Size
      </h3>
    </div>

    <p className="mt-4 text-sm leading-relaxed text-gray-300">
      Maintains a disciplined portfolio of approximately 30 (±5) carefully
      selected companies to ensure adequate monitoring and conviction-led
      allocation.
    </p>
  </div>

  {/* CARD 5 */}
  <div className="md:col-span-2 rounded-2xl border border-[#1EA64B]/15 bg-[#05221d] p-6">
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1EA64B]/10">
        <WaveSine size={20} className="text-[#1EA64B]" />
      </div>

      <h3 className="text-lg font-semibold text-white">
        Volatility Profile
      </h3>
    </div>

    <p className="mt-4 text-sm leading-relaxed text-gray-300">
      Due to higher exposure towards emerging businesses and concentrated
      positioning, the portfolio may experience relatively higher interim
      volatility while targeting superior long-term returns.
    </p>
  </div>
</div>

      </div>
    </section>
  );
}