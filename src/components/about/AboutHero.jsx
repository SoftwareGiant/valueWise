"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

import { Medal, ShieldCheck, TrendUp, ArrowRight } from "phosphor-react";

const principles = [
  {
    number: "01",
    title: "Client-First",
    description:
      "Preservation of client interest is our primary objective. Every investment decision is made with the long-term well-being of our investors at its centre.",
  },
  {
    number: "02",
    title: "Integrity",
    description:
      "We ensure honesty, fairness, and transparency at every step — building trust and accountability across all our relationships.",
  },
  {
    number: "03",
    title: "Excellence",
    description:
      "We pursue the highest standards through continuous improvement, intellectual rigor, and unwavering investment discipline.",
  },
];

export default function AboutHero() {
  return (
    <section className="relative overflow-hidden bg-[#041A18] pt-32 pb-24 px-6">
      {/* 🔥 GLOBAL GLOW */}
      <div
        className="absolute left-1/2 top-0 -translate-x-1/2 w-[700px] h-[700px] bg-[#1EA64B]/10 blur-[180px] rounded-full"
        aria-hidden="true"
      ></div>

      <div className="relative z-10 max-w-[1100px] mx-auto">
        {/* ================= HERO ================= */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* LEFT */}
          <div>
            <h1 className="heading text-[42px] md:text-[64px] leading-[1.05] text-white">
              Building Wealth <br />
              Through{" "}
              <span className="text-[#1EA64B]">Discipline and Research</span>
            </h1>

            <div
              className="w-16 h-[3px] bg-[#1EA64B] mt-6 mb-8"
              aria-hidden="true"
            ></div>

            {/* INTRO */}
            <p className="text-gray-300 text-[16px] leading-relaxed max-w-[620px]">
              ValueWise Advisory LLP, Investment Manager to Value Wise
              Investment Trust (SEBI Registered Category III AIF), is a young
              investment boutique firm with a clear focus on Indian equity
              markets. The firm has been established with the objective of
              delivering superior risk-adjusted investment returns through a
              disciplined, research-driven approach.
            </p>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative">
            {/* glow */}
            <div
              className="absolute -inset-6 bg-[#1EA64B]/10 blur-3xl rounded-[40px]"
              aria-hidden="true"
            ></div>

            {/* card */}


              <Image
                src="/about/hero.png"
                alt="Abstract office representation of ValueWise Advisory"
                width={700}
                height={500}
                className="rounded-[24px] object-cover"
              />
            
          </div>
        </div>

        {/* ================= CONTENT GRID ================= */}
        <div className="mt-20 grid lg:grid-cols-3 gap-6">
          {/* CARD 1 */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0 }}
            className="rounded-2xl border border-[#1EA64B]/20 bg-gradient-to-br from-[#041A18] to-[#052f26] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#1EA64B]/30"
          >
            {/* ICON */}
            <div className="w-14 h-14 rounded-2xl bg-[#1EA64B]/10 flex items-center justify-center mb-6">
              <Medal
                size={28}
                weight="duotone"
                className="text-[#1EA64B]"
                aria-hidden="true"
              />
            </div>

            <h2 className="text-white text-xl font-semibold mb-4">
              Experience That Matters
            </h2>

            <p className="text-gray-400 text-sm leading-relaxed">
          We bring deep institutional experience and strong leadership with a proven track record across multiple market cycles. Our focus is rooted in long-term wealth creation through fundamental analysis, prudent risk management, and a strong understanding of India’s evolving economic landscape.
            </p>


          </motion.div>

          {/* CARD 2 */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-2xl border border-[#1EA64B]/20 bg-gradient-to-br from-[#041A18] to-[#052f26] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#1EA64B]/30"
          >
            {/* ICON */}
            <div className="w-14 h-14 rounded-2xl bg-[#1EA64B]/10 flex items-center justify-center mb-6">
              <TrendUp
                size={28}
                weight="duotone"
                className="text-[#1EA64B]"
                aria-hidden="true"
              />
            </div>

            <h2 className="text-white text-xl font-semibold mb-4">
              India-First Investment Approach
            </h2>

            <p className="text-gray-400 text-sm leading-relaxed">
              We invest with a clear India-first approach, driven by our
              conviction in India’s long-term growth potential arising from
              structural reforms, an upwardly mobile and aspiring middle class,
              the push towards Atmanirbhar Bharat, and sustained capital
              expenditure.
            </p>
          </motion.div>

          {/* CARD 3 */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="rounded-2xl border border-[#1EA64B]/20 bg-gradient-to-br from-[#041A18] to-[#052f26] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#1EA64B]/30"
          >
            {/* ICON */}
            <div className="w-14 h-14 rounded-2xl bg-[#1EA64B]/10 flex items-center justify-center mb-6">
              <ShieldCheck
                size={28}
                weight="duotone"
                className="text-[#1EA64B]"
                aria-hidden="true"
              />
            </div>

            <h2 className="text-white text-xl font-semibold mb-4">
              Risk and Long-Term Compounding
            </h2>

            <p className="text-gray-400 text-sm leading-relaxed">
              Our strategies are designed to balance risk and reward, deliver
              consistent compounding, and achieve outperformance over the medium
              to long term while maintaining disciplined portfolio construction.
            </p>
          </motion.div>
        </div>

        {/* ================= TRUST BAR ================= */}
      <div className="mt-12">

  <div className="relative overflow-hidden rounded-3xl border border-[#1EA64B]/20 bg-gradient-to-r from-[#052824] to-[#041A18] p-8 md:p-10">

    {/* 🔥 GLOW */}
    <div
      className="absolute -right-10 top-1/2 -translate-y-1/2 w-[260px] h-[260px] bg-[#1EA64B]/10 blur-[120px] rounded-full"
      aria-hidden="true"
    ></div>

    <div className="relative z-10">

      {/* ================= HEADING ================= */}
      <div className="max-w-[820px]">

      

        <h2 className="text-[#1EA64B] text-2xl md:text-3xl font-semibold leading-tight">
         Aspirations and Guiding Principles
        </h2>

        <p className="mt-5 text-gray-300 text-sm md:text-[15px] leading-relaxed">
          We aspire to emerge as a leading and trusted asset manager committed
          to generating sustainable long-term wealth for our investors.
        </p>

        <p className="mt-4 text-gray-400 text-sm md:text-[15px] leading-relaxed">
          We aim to achieve this by adhering to our 3 guiding pillars:
        </p>

      </div>

      {/* ================= NUMBERED LIST ================= */}
      <div className="mt-10 flex flex-col divide-y divide-white/10 md:flex-row md:divide-x md:divide-y-0">
        {principles.map((item, index) => (
          <motion.div
            key={item.number}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group flex-1 py-8 first:pt-0 last:pb-0 md:px-8 md:py-0 md:first:pl-0 md:last:pr-0"
          >
            <span
              className="block text-[56px] font-bold leading-none text-transparent transition-colors duration-300 [-webkit-text-stroke:1.5px_rgba(30,166,75,0.4)] group-hover:[-webkit-text-stroke:1.5px_rgba(30,166,75,0.9)]"
            >
              {item.number}
            </span>

            <h3 className="mt-5 text-lg font-semibold text-white">
              {item.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-gray-400">
              {item.description}
            </p>
          </motion.div>
        ))}
      </div>

    </div>

  </div>

</div>
      </div>
    </section>
  );
}
