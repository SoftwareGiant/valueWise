"use client";

export default function OfferingSection() {
  return (
    <section className="bg-[#041A18] pt-28 pb-24 px-6 relative overflow-hidden">

      {/* 🔥 GLOBAL GLOW */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#1EA64B]/10 blur-[160px] rounded-full"></div>

      <div className="relative z-10 max-w-[1100px] mx-auto">

        {/* ================= HERO ================= */}
        <div >

          <h1 className="heading text-4xl md:text-5xl text-white mb-6 leading-tight">
            Value Wise{" "}
            <span className="text-[#1EA64B]">
              Undiscovered Fund
            </span>
          </h1>

          <div className="w-12 h-[3px] bg-[#1EA64B] mb-6"></div>

          <div className="space-y-5 text-gray-300 text-[15px] leading-relaxed">

            <p>
              Value Wise Undiscovered Fund is a SEBI registered Category III Alternative Investment Fund – Long Short strategy, aiming to generate superior long-term risk-adjusted returns for investors. The fund follows a research-driven and disciplined investment framework focused on capital preservation and sustainable wealth creation.
            </p>

            <p>
              We manage the portfolio through an integrated multi-layer approach:
            </p>

          </div>

        </div>

        {/* ================= CARDS ================= */}
        <div className="grid md:grid-cols-3 gap-6 mt-16">

          {/* CARD 1 */}
          <div className="relative rounded-2xl border border-[#1EA64B]/20 bg-gradient-to-br from-[#041A18] to-[#052f26] p-6 overflow-hidden group">

            {/* glow */}
            <div className="absolute -top-10 -right-10 w-[200px] h-[200px] bg-[#1EA64B]/20 blur-[100px] rounded-full opacity-60 group-hover:opacity-100 transition"></div>

            <div className="relative z-10">
              <h3 className="text-white font-semibold mb-3">
                • Fundamental Approach
              </h3>

              <p className="text-gray-300 text-sm leading-relaxed">
                Bottom-up stock selection based on business quality, earnings visibility, return on capital, valuation comfort, and management strength to create long-term compounding opportunities.
              </p>
            </div>
          </div>

          {/* CARD 2 */}
          <div className="relative rounded-2xl border border-[#1EA64B]/20 bg-gradient-to-br from-[#041A18] to-[#052f26] p-6 overflow-hidden group">

            <div className="absolute -top-10 -right-10 w-[200px] h-[200px] bg-[#1EA64B]/20 blur-[100px] rounded-full opacity-60 group-hover:opacity-100 transition"></div>

            <div className="relative z-10">
              <h3 className="text-white font-semibold mb-3">
                • Tactical Approach
              </h3>

              <p className="text-gray-300 text-sm leading-relaxed">
                Opportunistic allocation to capture alpha arising from corporate actions, volatility, and valuation dislocations across market cycles.
              </p>
            </div>
          </div>

          {/* CARD 3 */}
          <div className="relative rounded-2xl border border-[#1EA64B]/20 bg-gradient-to-br from-[#041A18] to-[#052f26] p-6 overflow-hidden group">

            <div className="absolute -top-10 -right-10 w-[200px] h-[200px] bg-[#1EA64B]/20 blur-[100px] rounded-full opacity-60 group-hover:opacity-100 transition"></div>

            <div className="relative z-10">
              <h3 className="text-white font-semibold mb-3">
                • Derivative & Hedging Approach
              </h3>

              <p className="text-gray-300 text-sm leading-relaxed">
                Selective use of derivatives for hedging drawdowns, controlling portfolio risk, and enhancing returns without compromising downside protection.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}