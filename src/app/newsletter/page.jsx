"use client";

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { EnvelopeSimple, FileText } from "phosphor-react";

export default function page() {
  const months = [
    "May 2026",
    "April 2026",
    "March 2026",
    "February 2026",
    "January 2026",
    "December 2025",
    "November 2025",
  ];

  return (
    <div>
      <Navbar />

      <section className="bg-[#041A18] pt-28 pb-24 px-6 relative overflow-hidden">
        {/* 🔥 GLOBAL GLOW */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#1EA64B]/10 blur-[160px] rounded-full"></div>

        <div className="relative z-10 max-w-[1100px] mx-auto">
          {/* ================= HERO ================= */}
          <div className="mb-14 max-w-[800px]">
            <h1 className="heading text-4xl md:text-5xl text-white mb-4">
              Newsletter & <span className="text-[#1EA64B]">Fact Sheet</span>
            </h1>

            <p className="text-gray-300 text-sm leading-relaxed">
              Stay updated with our latest insights, market analysis, and fund
              performance reports.
            </p>
          </div>

          {/* ================= GRID ================= */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* ================= LEFT (NEWSLETTER) ================= */}
            <div className="rounded-2xl border border-[#1EA64B]/20 bg-gradient-to-br from-[#041A18] to-[#052f26] p-8">
              {/* ICON + TITLE */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-[#1EA64B]/10 flex items-center justify-center">
                  <EnvelopeSimple size={20} className="text-[#1EA64B]" />
                </div>
                <h2 className="text-white text-lg font-semibold">Newsletter</h2>
              </div>

              <p className="text-gray-300 text-sm mb-6">
                Subscribe to our newsletter for regular updates on market
                trends, investment insights, and fund performance.
              </p>

              {/* FORM */}
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full bg-transparent border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#1EA64B]"
                />

                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full bg-transparent border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#1EA64B]"
                />

                <input
                  type="text"
                  placeholder="Phone Number"
                  className="w-full bg-transparent border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#1EA64B]"
                />

                <button className="w-full bg-[#1EA64B] py-3 rounded-lg text-sm font-medium mt-2 hover:opacity-90 transition cursor-pointer">
                  Subscribe to Newsletter
                </button>
              </div>

              {/* ARCHIVE */}
              <div className="mt-10 border-t border-white/10 pt-6">
                <h3 className="text-white text-sm font-medium mb-4">
                  Newsletter Archive
                </h3>

                <div className="space-y-3 text-sm">
                  {["May 2026", "April 2026"].map((item, i) => (
                    <div
                      key={i}
                      className="flex justify-between text-gray-300 hover:text-white cursor-pointer"
                    >
                      <span>{item}</span>
                      <span className="text-[#1EA64B]">View</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* ================= RIGHT (FACT SHEET) ================= */}
            <div className="rounded-2xl border border-[#1EA64B]/20 bg-gradient-to-br from-[#041A18] to-[#052f26] p-8">
              {/* ICON + TITLE */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-[#1EA64B]/10 flex items-center justify-center">
                  <FileText size={20} className="text-[#1EA64B]" />
                </div>
                <h2 className="text-white text-lg font-semibold">Fact Sheet</h2>
              </div>

              <p className="text-gray-300 text-sm mb-6">
                Access monthly fact sheets containing detailed fund performance,
                portfolio composition, and key metrics.
              </p>

              {/* INFO BOX */}
              <div className="bg-[#1EA64B]/10 border border-[#1EA64B]/20 rounded-lg p-4 text-sm text-gray-300 mb-6">
                Click on any month below to request the fact sheet via email.
                We'll send it to you promptly.
              </div>

              {/* LIST */}
              <div className="space-y-3">
                {months.map((item, i) => (
                  <div
                    key={i}
                    className="flex justify-between items-center border border-white/10 rounded-lg px-4 py-3 hover:border-[#1EA64B]/30 transition"
                  >
                    <span className="text-gray-300 text-sm">{item}</span>

                    <button className="text-[#1EA64B] text-sm hover:underline cursor-pointer">
                      Request via Email
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
