"use client";

import { motion } from "framer-motion";
import { MagnifyingGlass, ShieldCheck, Target } from "phosphor-react";

const approaches = [
  {
    icon: MagnifyingGlass,
    title: "Fundamental Approach",
    points: [
      "Bottom-up stock selection driven by in-depth research",
      "Focus on business quality and margin of safety",
      "Preference for long-term compounding businesses",
    ],
  },
  {
    icon: Target,
    title: "Tactical Approach",
    points: [
      "Capture short-term market dislocations",
      "Flexible allocation across sectors and themes",
      "Enhance returns with disciplined positioning",
    ],
  },
  /* hidden
  {
    icon: ShieldCheck,
    title: "Derivative and Hedging Approach",
    points: [
      "Used selectively for hedging and protection",
      "Improve portfolio risk-return profile",
      "Strict adherence to risk management discipline",
    ],
  },
  */
];

export default function OfferingSection() {
  return (
    <section className="bg-[#FAF6EA] pt-28 pb-24 px-6 relative overflow-hidden">

      {/* 🔥 GLOBAL GLOW */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#1EA64B]/10 blur-[160px] rounded-full"></div>

      <div className="relative z-10 max-w-[1100px] mx-auto">

        {/* ================= HERO ================= */}
        <div >

          <h1 className="heading text-4xl md:text-5xl text-[#0f1f1c] mb-6 leading-tight">
            Value Wise{" "}
            <span className="text-[#1EA64B]">
              Undiscovered Fund
            </span>
          </h1>

          <div className="w-12 h-[3px] bg-[#1EA64B] mb-6"></div>

          <div className="space-y-5 text-gray-600 text-[15px] leading-relaxed">

            <p>
          Value Wise Undiscovered Fund is the first scheme of Value Wise Investment Trust, a SEBI-registered Category III AIF. This open-ended scheme follows a long–short strategy focused on identifying high-conviction opportunities in Indian equities while seeking superior risk-adjusted returns through disciplined investing, prudent portfolio construction and selective hedging. </p>

            <p>
         We manage the portfolio through an integrated multi-layer approach:  </p>

          </div>

        </div>

        {/* ================= CARDS ================= */}
        <div className="grid gap-6 md:grid-cols-2 mt-16">

          {approaches.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative rounded-2xl border border-[#1EA64B]/20 bg-gradient-to-br from-white to-[#FAF6EA] p-6 overflow-hidden group transition duration-300 hover:-translate-y-1 hover:border-[#1EA64B]/30"
              >

                {/* glow */}
                <div
                  className="absolute -top-10 -right-10 w-[200px] h-[200px] bg-[#1EA64B]/20 blur-[100px] rounded-full opacity-60 group-hover:opacity-100 transition"
                  aria-hidden="true"
                ></div>

                <div className="relative z-10">

                  {/* ICON */}
                  <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#1EA64B]/10 mb-4">
                    <Icon
                      size={20}
                      weight="duotone"
                      className="text-[#1EA64B]"
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="text-[#0f1f1c] font-semibold mb-3">
                    {item.title}
                  </h3>

                  <ul className="text-gray-600 text-sm space-y-2">
                    {item.points.map((point) => (
                      <li key={point} className="flex gap-2">
                        <span className="shrink-0">•</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                </div>
              </motion.div>
            );
          })}

        </div>

        {/* ================= CARDS (previous paragraph version, hidden) =================

          CARD 1
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0 }}
            className="relative rounded-2xl border border-[#1EA64B]/20 bg-gradient-to-br from-white to-[#FAF6EA] p-6 overflow-hidden group transition duration-300 hover:-translate-y-1 hover:border-[#1EA64B]/30"
          >

            glow
            <div className="absolute -top-10 -right-10 w-[200px] h-[200px] bg-[#1EA64B]/20 blur-[100px] rounded-full opacity-60 group-hover:opacity-100 transition"></div>

            <div className="relative z-10">
              <h3 className="text-[#0f1f1c] font-semibold mb-3">
                Fundamental Approach
              </h3>

              <p className="text-gray-600 text-sm leading-relaxed text-justify">
          Bottom-up stock selection based on business quality, earnings visibility, return on capital, valuation comfort, and management strength to create long-term compounding opportunities.   </p>
            </div>
          </motion.div>

          CARD 2
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative rounded-2xl border border-[#1EA64B]/20 bg-gradient-to-br from-white to-[#FAF6EA] p-6 overflow-hidden group transition duration-300 hover:-translate-y-1 hover:border-[#1EA64B]/30"
          >

            <div className="absolute -top-10 -right-10 w-[200px] h-[200px] bg-[#1EA64B]/20 blur-[100px] rounded-full opacity-60 group-hover:opacity-100 transition"></div>

            <div className="relative z-10">
              <h3 className="text-[#0f1f1c] font-semibold mb-3">
                Tactical Approach
              </h3>

              <p className="text-gray-600 text-sm leading-relaxed text-justify">
            Opportunistic allocation to capture alpha arising from corporate actions, volatility, and valuation dislocations across market cycles. </p>
            </div>
          </motion.div>

          CARD 3
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative rounded-2xl border border-[#1EA64B]/20 bg-gradient-to-br from-white to-[#FAF6EA] p-6 overflow-hidden group transition duration-300 hover:-translate-y-1 hover:border-[#1EA64B]/30"
          >

            <div className="absolute -top-10 -right-10 w-[200px] h-[200px] bg-[#1EA64B]/20 blur-[100px] rounded-full opacity-60 group-hover:opacity-100 transition"></div>

            <div className="relative z-10">
              <h3 className="text-[#0f1f1c] font-semibold mb-3">
                Derivative and Hedging Approach
              </h3>

              <p className="text-gray-600 text-sm leading-relaxed text-justify">
                Selective use of derivatives for hedging drawdowns, controlling portfolio risk, and enhancing returns without compromising downside protection.
              </p>
            </div>
          </motion.div>

        ================= */}

      </div>
    </section>
  );
}
