"use client";

import { motion } from "framer-motion";

const approaches = [
  {
    title: "Fundamental Approach",
    points: [
      "Bottom-up stock selection driven by in-depth research",
      "Focus on business quality and margin of safety",
      "Preference for long-term compounding businesses",
    ],
  },
  {
    title: "Tactical Approach",
    points: [
      "Capture short-term market dislocations",
      "Flexible allocation across sectors and themes",
      "Enhance returns with disciplined positioning",
    ],
  },
  /* hidden
  {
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
    <section className="relative flex sm:min-h-screen items-center overflow-hidden bg-[#FAF6EA] pt-32 pb-24 px-6">


      <div className="relative z-10 w-full max-w-[1200px] mx-auto">

        {/* ================= HERO ================= */}
        <div >

          <h1 className="heading text-balance text-[40px] leading-[1.05] sm:text-[50px] lg:text-[clamp(50px,4.7vw,62px)] text-[#0f1f1c] mb-7">
            Value Wise{" "}
            <span className="text-[#1EA64B]">
              Undiscovered Fund
            </span>
          </h1>

          <div className="w-16 h-[3px] bg-[#1EA64B] mb-7"></div>

          <div className="space-y-5 text-gray-600 text-[17px] leading-relaxed lg:text-[18px]">

            <p>
          Value Wise Undiscovered Fund is the first scheme of Value Wise Investment Trust, a SEBI-registered Category III AIF. This open-ended scheme follows a long–short strategy focused on identifying high-conviction opportunities in Indian equities while seeking superior risk-adjusted returns through disciplined investing, prudent portfolio construction, and selective hedging.</p>

            <p>
         We manage the portfolio through an integrated multi-layer approach:  </p>

          </div>

        </div>

        {/* ================= CARDS ================= */}
        <div className="grid gap-6 md:grid-cols-2 mt-10">

          {approaches.map((item, index) => {
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative rounded-2xl border border-[#1EA64B]/20 box-beige p-6 overflow-hidden group transition duration-300 hover:-translate-y-1 hover:border-[#1EA64B]/30"
              >


                <div className="relative z-10">

                  <h3 className="text-xl text-[#0f1f1c] font-semibold mb-3">
                    {item.title}
                  </h3>

                  <ul className="text-gray-600 text-base space-y-2">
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
            className="relative rounded-2xl border border-[#1EA64B]/20 box-beige p-6 overflow-hidden group transition duration-300 hover:-translate-y-1 hover:border-[#1EA64B]/30"
          >

            glow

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
            className="relative rounded-2xl border border-[#1EA64B]/20 box-beige p-6 overflow-hidden group transition duration-300 hover:-translate-y-1 hover:border-[#1EA64B]/30"
          >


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
            className="relative rounded-2xl border border-[#1EA64B]/20 box-beige p-6 overflow-hidden group transition duration-300 hover:-translate-y-1 hover:border-[#1EA64B]/30"
          >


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
