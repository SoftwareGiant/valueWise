"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import {
  CalendarBlank,
  ChartLineUp,
  Globe,
  LockOpen,
  ArrowsLeftRight,
  FileText,
  ArrowRight,
} from "phosphor-react";

const fundInfo = [
  {
    icon: LockOpen,
    text: "Open-ended scheme",
  },
  {
    icon: CalendarBlank,
    text: "Inception date: 17th December 2024",
  },
  {
    icon: ChartLineUp,
    text: "Benchmark: NSE500 TRI",
  },
  {
    icon: ArrowsLeftRight,
    text: "Long Short Strategy",
  },
  {
    icon: FileText,
    text: "Monthly post-tax NAV reporting for investors",
  },
];

export default function OfferingPreview() {
  return (
    <section className="relative overflow-hidden bg-[#F5F7F6] py-24 px-6">

      {/* 🔥 GLOW */}
      <div className="absolute right-0 top-0 h-[400px] w-[400px] rounded-full bg-[#1EA64B]/10 blur-[140px]"></div>

      <div className="relative z-10 mx-auto max-w-[1200px]">

        {/* ================= TOP ================= */}
        <div className="grid gap-14 lg:grid-cols-[1fr_520px] items-center">

          {/* LEFT */}
          <div>

            <h2 className="heading text-[38px] md:text-[56px] leading-[1.1] text-[#0f1f1c]">
             Introducing Value Wise{" "}
              <span className="text-[#1EA64B]">
                Undiscovered Fund
              </span>
            </h2>

            <p className="mt-6 text-gray-600 text-[15px] leading-relaxed max-w-[640px]">
              A SEBI registered Category III Alternative Investment Fund aiming
              to generate superior risk-adjusted returns over the medium to long
              term by identifying alpha generating Indian businesses.
            </p>

         

            {/* CTA */}
            <div className="mt-10">

              <Link href="/offering">

                <button className="relative overflow-hidden rounded-xl bg-[#1EA64B] px-7 py-3 text-sm font-medium text-white group cursor-pointer">

                  {/* glow */}
                  <span className="absolute inset-0 bg-[#1EA64B] blur-md opacity-40 transition group-hover:opacity-70"></span>

                  <span className="relative z-10 flex items-center gap-2">
                    Explore Our Offerings
                    <ArrowRight size={18} />
                  </span>

                </button>

              </Link>

            </div>

          </div>

          {/* ================= RIGHT CARD ================= */}
          <div className="relative">

            {/* glow */}
            <div className="absolute -inset-4 rounded-[36px] bg-[#1EA64B]/10 blur-3xl"></div>

            <div className="relative overflow-hidden rounded-[32px] border border-[#1EA64B]/10 bg-white p-8 shadow-[0_20px_60px_rgba(0,0,0,0.06)]">

              {/* top gradient */}
              <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-[#1EA64B] to-emerald-300"></div>

             <div className="grid gap-4">

  {fundInfo.map((item, index) => {
    const Icon = item.icon;

    return (
      <motion.div
        key={index}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        className="flex items-center gap-4 rounded-2xl border border-[#1EA64B]/10 bg-[#F8FBF9] p-5 transition duration-300 hover:-translate-y-1"
      >

        {/* ICON */}
        <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-[#1EA64B]/10">

          <Icon
            size={22}
            weight="duotone"
            className="text-[#1EA64B]"
          />

        </div>

        {/* TEXT */}
        <p className="text-sm  leading-relaxed text-[#0f1f1c]">
          {item.text}
        </p>

      </motion.div>
    );
  })}

</div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}