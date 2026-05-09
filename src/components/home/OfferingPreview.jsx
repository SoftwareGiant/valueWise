"use client";
import Link from "next/link";
import { TrendUp, Target, ShieldCheck } from "phosphor-react";

export default function OfferingPreview() {
  return (
    <section className="relative bg-[#041A18] py-28   px-6 overflow-hidden">
      {/* 🔥 BACKGROUND GLOW */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#1EA64B]/10 blur-[160px] rounded-full" aria-hidden="true"></div>

      <div className="relative z-10 max-w-[1100px]  mx-auto">
        {/* 🔥 HEADER */}
        <div className="mb-14 max-w-[800px]">
          <p className="text-[#1EA64B] text-sm tracking-[2px] mb-3">
            OUR OFFERING
          </p>

          <h2 className="heading text-[42px] md:text-[52px] text-white leading-[1.1] mb-5">
            Investment Strategies Built for{" "}
            <span className="text-[#1EA64B]">Long-Term Alpha</span>
          </h2>
          <div className="w-12 h-[3px] bg-[#1EA64B] my-4 rounded" aria-hidden="true"></div>

          <p className="text-gray-300 text-[15px]">
            Our disciplined framework combines deep research, tactical
            positioning, and robust risk management to deliver consistent
            long-term performance.
          </p>
        </div>

        {/* 🔥 CARDS */}
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Fundamental Approach",
              desc: "Bottom-up stock selection driven by deep research and long-term value creation.",
              icon: <TrendUp size={22} aria-hidden="true" />,
            },
            {
              title: "Tactical Approach",
              desc: "Flexible positioning to capture market inefficiencies and short-term opportunities.",
              icon: <Target size={22} aria-hidden="true" />,
            },
            {
              title: "Risk Management",
              desc: "Structured risk controls to protect capital and ensure stability across cycles.",
              icon: <ShieldCheck size={22} aria-hidden="true" />,
            },
          ].map((item, i) => (
            <div
              key={i}
              className="group relative rounded-2xl border border-[#1EA64B]/20 bg-gradient-to-br from-[#041A18] to-[#052f26] p-7 overflow-hidden hover:-translate-y-2 transition duration-500"
            >
              {/* glow */}
              <div className="absolute -top-16 -right-16 w-[200px] h-[200px] bg-[#1EA64B]/20 blur-[120px] rounded-full opacity-0 group-hover:opacity-100 transition" aria-hidden="true"></div>

              <div className="relative z-10">
                {/* icon */}
                <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-[#1EA64B]/10 text-[#1EA64B] mb-5">
                  {item.icon}
                </div>

                {/* title */}
                <h3 className="text-white text-lg font-semibold mb-3">
                  {item.title}
                </h3>

                {/* desc */}
                <p className="text-gray-300 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* 🔥 CTA */}
        <div className="mt-12 flex items-center gap-4">
          <Link 
            href="/offering"
            className="inline-block bg-[#1EA64B] cursor-pointer px-6 py-3 rounded-lg text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#1EA64B] focus:ring-offset-2 focus:ring-offset-[#041A18]"
          >
              Explore Our Offering →
          </Link>
        </div>
      </div>
    </section>
  );
}
