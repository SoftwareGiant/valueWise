"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "phosphor-react";

const positions = [
  {
    title: "Equity Research Analyst",
    tags: ["Full-time", "Mumbai / Hybrid", "2-5 years experience"],
    description:
      "We're seeking a talented equity research analyst to join our investment team. The ideal candidate will have strong analytical skills, experience in fundamental analysis, and a passion for discovering undervalued opportunities in Indian equity markets",
    responsibilities: [
      "Conduct in-depth fundamental research on companies across sectors",
      "Build financial models and perform valuation analysis",
      "Track portfolio companies and provide regular updates",
      "Support portfolio construction and risk management",
    ],
  },
  {
    title: "Dealer / Portfolio Operations",
    tags: ["Full-time", "Mumbai", "3-6 years experience"],
    description:
      "Looking for an experienced dealer to manage trade execution, portfolio operations, and regulatory compliance. Must have strong understanding of equity markets, derivatives, and fund operations",
    responsibilities: [
      "Execute equity and derivative trades efficiently",
      "Manage portfolio accounting and reconciliation",
      "Ensure compliance with SEBI AIF regulations",
      "Coordinate with brokers, custodians, and auditors",
    ],
  },
];

export default function OpenPositions() {
  return (
    <section className="bg-white px-6 py-24">
      <div className="mx-auto max-w-[1200px]">
        <h2 className="heading mb-12 text-[38px] leading-[1.1] md:text-[56px] text-[#1EA64B]">
          Open Positions
        </h2>

        <div className="space-y-8">
          {positions.map((position, index) => (
            <motion.article
              key={position.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="rounded-2xl border border-[#1EA64B]/10 box-white p-8 shadow-[0_10px_40px_rgba(0,0,0,0.05)] transition duration-300 hover:-translate-y-1 hover:border-[#1EA64B]/30"
            >
              <h3 className="mb-3 text-2xl font-semibold text-[#0f1f1c]">
                {position.title}
              </h3>

              <ul className="mb-4 flex flex-wrap gap-3 text-sm">
                {position.tags.map((tag) => (
                  <li
                    key={tag}
                    className={`rounded-full px-3 py-1 ${
                      tag === "Full-time"
                        ? "bg-[#1EA64B]/10 text-[#1EA64B]"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {tag}
                  </li>
                ))}
              </ul>

              <p className="mb-5 text-base leading-relaxed text-gray-600">{position.description}</p>

              <h4 className="mb-2 text-[18px] font-semibold text-[#0f1f1c]">
                Key Responsibilities
              </h4>

              <ul className="mb-6 list-disc space-y-2 pl-5 text-base text-gray-600">
                {position.responsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <Link
                href="#general-application"
                className="btn-primary inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-base font-medium"
              >
                Apply Now
                <ArrowRight size={16} weight="bold" aria-hidden="true" className="btn-arrow" />
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
