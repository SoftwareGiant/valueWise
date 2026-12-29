"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import {
  LockOpen,
  Stack,
  MagnifyingGlass,
  Target,
  ArrowRight,
} from "phosphor-react";

const fundInfo = [
  {
    icon: LockOpen,
    text: "Open-ended Scheme",
  },
  {
    icon: Stack,
    text: "Flexi-cap Portfolio",
  },
  {
    icon: MagnifyingGlass,
    text: "Bottom-up Stock Selection",
  },
  {
    icon: Target,
    text: "Benchmark: NSE500 TRI",
  },
];

export default function OfferingPreview() {
  return (
    <section className="relative overflow-hidden bg-white py-24 px-6">


      <div className="relative z-10 mx-auto max-w-[1200px]">

        {/* ================= TOP ================= */}
        <div className="grid gap-14 lg:grid-cols-[1fr_520px] items-center">

          {/* LEFT */}
          <div>

            <h2 className="heading text-balance text-[38px] md:text-[56px] leading-[1.1] text-[#0f1f1c]">
             Value Wise{" "}
              <span className="text-[#1EA64B]">
                Undiscovered Fund
              </span>
            </h2>

            <p className="mt-6 text-gray-600 text-[17px] leading-relaxed lg:text-[18px] max-w-[640px]">
              A SEBI registered Category III Alternative Investment Fund
            </p>

         

            {/* CTA */}
            <div className="mt-10">

              <Link
                href="/offering"
                className="btn-primary inline-flex items-center gap-2 rounded-xl px-7 py-3 text-base font-medium"
              >
                Explore Our Offerings
                <ArrowRight size={18} weight="bold" aria-hidden="true" className="btn-arrow" />
              </Link>

            </div>

          </div>

          {/* ================= RIGHT CARD ================= */}
          <div className="relative">


            <div className="relative overflow-hidden rounded-[32px] border border-[#1EA64B]/10 box-white p-8 shadow-[0_20px_60px_rgba(0,0,0,0.06)]">

              {/* top bar in the logo green */}
              <div className="absolute top-0 left-0 h-1 w-full bg-[#1EA64B]"></div>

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
        className="flex items-center gap-4 rounded-2xl border border-[#1EA64B]/10 box-white p-5 transition duration-300 hover:-translate-y-1"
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
        <p className="text-base  leading-relaxed text-[#0f1f1c]">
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