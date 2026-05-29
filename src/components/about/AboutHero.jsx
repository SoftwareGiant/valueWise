"use client";

import Image from "next/image";
import Link from "next/link";

import { Buildings, ShieldCheck, TrendUp, ArrowRight } from "phosphor-react";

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
            <p className="text-[#1EA64B] text-sm tracking-[3px] mb-4">
              ABOUT US
            </p>

            <h1 className="heading text-[42px] md:text-[64px] leading-[1.05] text-white">
              Building Wealth <br />
              Through{" "}
              <span className="text-[#1EA64B]">Discipline & Research</span>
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
            <div className="relative rounded-[32px] border border-white/10 bg-gradient-to-br from-[#052824] to-[#041A18] p-3 sm:p-4 overflow-hidden">
              <div
                className="absolute top-0 right-0 w-[220px] h-[220px] bg-[#1EA64B]/10 blur-[100px] rounded-full"
                aria-hidden="true"
              ></div>

              <Image
                src="/about/hero.png"
                alt="Abstract office representation of ValueWise Advisory"
                width={700}
                height={500}
                className="rounded-[24px] object-cover"
              />
            </div>
          </div>
        </div>

        {/* ================= CONTENT GRID ================= */}
        <div className="mt-20 grid lg:grid-cols-3 gap-6">
          {/* CARD 1 */}
          <div className="rounded-2xl border border-[#1EA64B]/20 bg-gradient-to-br from-[#041A18] to-[#052f26] p-7">
            {/* ICON */}
            <div className="w-14 h-14 rounded-2xl bg-[#1EA64B]/10 flex items-center justify-center mb-6">
              <Buildings
                size={28}
                weight="duotone"
                className="text-[#1EA64B]"
                aria-hidden="true"
              />
            </div>

            <h2 className="text-white text-xl font-semibold mb-4">
              Institutional Experience
            </h2>

            <p className="text-gray-400 text-sm leading-relaxed">
          We bring deep institutional experience and strong leadership with a proven track record across multiple market cycles. Our focus is rooted in long-term wealth creation through fundamental analysis, prudent risk management, and a strong understanding of India’s evolving economic landscape.
            </p>

         
          </div>

          {/* CARD 2 */}
          <div className="rounded-2xl border border-[#1EA64B]/20 bg-gradient-to-br from-[#041A18] to-[#052f26] p-7">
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
          </div>

          {/* CARD 3 */}
          <div className="rounded-2xl border border-[#1EA64B]/20 bg-gradient-to-br from-[#041A18] to-[#052f26] p-7">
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
              Risk & Long-Term Compounding
            </h2>

            <p className="text-gray-400 text-sm leading-relaxed">
              Our strategies are designed to balance risk and reward, deliver
              consistent compounding, and achieve outperformance over the medium
              to long term while maintaining disciplined portfolio construction.
            </p>
          </div>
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
          ASPIRATIONS & GUIDING PRINCIPLES
        </h2>

        <p className="mt-5 text-gray-300 text-sm md:text-[15px] leading-relaxed">
          We aspire to emerge as a leading and trusted asset manager committed
          to generating sustainable long-term wealth for our investors.
        </p>

        <p className="mt-4 text-gray-400 text-sm md:text-[15px] leading-relaxed">
          We aim to achieve this by adhering to our 3 guiding pillars:
        </p>

      </div>

      {/* ================= CARDS ================= */}
      <div className="mt-10 grid gap-5 md:grid-cols-3">

        {/* CARD 1 */}
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">

          <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-[#1EA64B]/10 text-[#1EA64B] text-lg font-semibold mb-5">
            01
          </div>

          <h3 className="text-white text-lg font-semibold mb-3">
            Client-First
          </h3>

          <p className="text-sm leading-relaxed text-gray-400">
            Preservation of client interest is our primary objective. Every
            investment decision is made with the long-term well-being of our
            investors at its centre.
          </p>

        </div>

        {/* CARD 2 */}
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">

          <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-[#1EA64B]/10 text-[#1EA64B] text-lg font-semibold mb-5">
            02
          </div>

          <h3 className="text-white text-lg font-semibold mb-3">
            Integrity
          </h3>

          <p className="text-sm leading-relaxed text-gray-400">
            We ensure honesty, fairness, and transparency at every step —
            building trust and accountability across all our relationships.
          </p>

        </div>

        {/* CARD 3 */}
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">

          <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-[#1EA64B]/10 text-[#1EA64B] text-lg font-semibold mb-5">
            03
          </div>

          <h3 className="text-white text-lg font-semibold mb-3">
            Excellence
          </h3>

          <p className="text-sm leading-relaxed text-gray-400">
            We pursue the highest standards through continuous improvement,
            intellectual rigor, and unwavering investment discipline.
          </p>

        </div>

      </div>

    </div>

  </div>

</div>
      </div>
    </section>
  );
}
