"use client";

import { motion } from "framer-motion";
import {
  TrendUp,
  Target,
  ShieldCheck,
} from "phosphor-react";

const philosophy = [
  {
    icon: TrendUp,
    number: "01",
    title: "Long-Term Wealth Creation",
    description:
      "We focus on owning businesses capable of generating durable value and sustained wealth creation across market cycles.",
  },
  {
    icon: Target,
    number: "02",
    title: "Relative Outperformance",
    description:
      "We strive to outperform the benchmark over medium to long term, especially during market drawdowns and generate superior outcomes through differentiated ideas and disciplined execution.",
  },
  {
    icon: ShieldCheck,
    number: "03",
    title: "Disciplined Risk Management",
    description:
      "We evaluate all investment opportunities through a balanced risk-reward lens supported by internal risk guardrails.",
  },
];

export default function InvestmentPhilosophy() {
  return (
    <section className="relative overflow-hidden bg-[#F5F7F6] py-24 px-6">

      {/* 🔥 BACKGROUND GLOW */}
      <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[700px] h-[700px] bg-[#1EA64B]/10 blur-[180px] rounded-full"></div>

      <div className="relative z-10 mx-auto max-w-[1100px]">

        {/* ================= HEADING ================= */}
        <div className="max-w-[760px]">



          <h2 className="heading text-[38px] text-[#1EA64B] md:text-[56px] leading-[1.1] ">

             INVESTMENT PHILOSOPHY

          </h2>

        </div>

        <p className="mt-6 text-gray-600 text-[15px] leading-relaxed max-w-none">
          Our philosophy is built around disciplined investing, long-term
          thinking, and consistent risk management aimed at delivering
          sustainable wealth creation for investors.
        </p>

        {/* ================= CARDS ================= */}
        <div className="mt-16 grid gap-6 lg:grid-cols-3">

          {philosophy.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-[30px] border border-[#1EA64B]/20 bg-white p-8 shadow-[0_10px_40px_rgba(0,0,0,0.05)] transition duration-300 hover:-translate-y-2 hover:border-[#1EA64B]/30"
              >

                {/* 🔥 HOVER GLOW */}
                <div className="absolute -right-10 -top-10 h-[180px] w-[180px] rounded-full bg-[#1EA64B]/10 blur-[90px] opacity-0 transition duration-300 group-hover:opacity-100"></div>

                {/* ICON */}
                <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#1EA64B]/10 bg-[#1EA64B]/10">
                  <Icon
                    size={28}
                    weight="duotone"
                    className="text-[#1EA64B]"
                  />
                </div>

                {/* CONTENT */}
                <div className="relative z-10 mt-8">

                  <span className="text-[#1EA64B] text-xs font-semibold uppercase tracking-[2px]">
                    Step {item.number}
                  </span>

                  <h3 className="mt-2 text-[22px] font-semibold leading-snug text-[#0f1f1c]">
                    {item.title}
                  </h3>

                  <div className="mt-5 h-[1px] w-16 bg-[#1EA64B]/20"></div>

                  <p className="mt-5 text-sm leading-relaxed text-gray-600">
                    {item.description}
                  </p>

                </div>

              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
}