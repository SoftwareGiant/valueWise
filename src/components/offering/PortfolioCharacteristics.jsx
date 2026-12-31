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
  },
];

export default function PortfolioCharacteristics() {
  return (
    <section className="relative bg-white py-24 px-6 overflow-hidden">


      <div className="relative z-10 max-w-[1200px] mx-auto">

        {/* HEADING */}
        <h2 className="heading text-[38px] md:text-[56px] text-[#1EA64B] leading-[1.1] mb-12">
           Portfolio Characteristics
          </h2>

        {/* VERTICAL LIST: numbered, stacked full-width cards, same style as the
            Investment Philosophy cards on the home page */}
        <div className="space-y-6">
          {characteristics.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="box-white border border-white rounded-2xl p-6 sm:p-8 text-left shadow-sm hover:shadow-lg transition duration-300 hover:-translate-y-1 hover:border-[#1EA64B]/30"
            >
              <h3 className="heading flex gap-3 text-xl font-semibold leading-snug text-[#1EA64B] md:text-[22px]">
                <span className="lining-nums tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span aria-hidden="true" className="font-normal opacity-50">|</span>
                <span>{item.title}</span>
              </h3>

              <p className="mt-3 text-[17px] leading-relaxed text-gray-600">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}