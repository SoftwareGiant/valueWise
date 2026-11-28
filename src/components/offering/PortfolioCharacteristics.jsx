"use client";

import { motion } from "framer-motion";

const characteristics = [
  {
    title: "Flexible Market Cap Exposure",
    description:
      "A flexi-cap portfolio with a strong bias towards mid, small and emerging businesses across sectors where long-term growth potential is significantly under-recognized",
  },
  {
    title: "Equity Instruments",
    description:
      "Investments are primarily made in listed equities, with selective exposure to unlisted and pre-IPO opportunities where risk-reward is favourable",
  },
  {
    title: "High Conviction Structure",
    description:
      "The portfolio follows a concentrated “comet” approach — higher allocation to best ideas complemented by a diversified tail — enabling meaningful alpha generation",
  },
  {
    title: "Focused Portfolio Size",
    description:
      "Maintains a disciplined portfolio of approximately 30 (±5) carefully selected companies to ensure adequate monitoring and conviction-led allocation",
  },
  {
    title: "Volatility Profile",
    description:
      "Due to higher exposure towards emerging businesses and concentrated positioning, the portfolio may experience relatively higher interim volatility while targeting superior long-term returns",
    wide: true,
  },
];

export default function PortfolioCharacteristics() {
  return (
    <section className="relative bg-white py-20 px-6 overflow-hidden">


      <div className="relative z-10 max-w-[1100px] mx-auto">

        {/* HEADING */}
        <h2 className="heading text-[38px] md:text-[56px] text-[#1EA64B] leading-[1.1] mb-12">
           Portfolio Characteristics
          </h2>

        {/* CARDS */}
        <div className="grid gap-5 md:grid-cols-2">
          {characteristics.map((item, index) => {
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`group rounded-2xl border border-[#1EA64B]/15 box-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#1EA64B]/30 ${
                  item.wide ? "md:col-span-2" : ""
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#1EA64B]/10 transition duration-300 group-hover:bg-[#1EA64B]/20">
                    <span className="text-sm font-semibold leading-none text-[#1EA64B]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-[#0f1f1c]">
                    {item.title}
                  </h3>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-gray-600">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}