"use client";

import {
  TrendUp,
  Users,
  Briefcase,
  Heart,
} from "phosphor-react";

export default function Careershero() {
  return (
    <section className="bg-[#041A18] pt-28 pb-24 px-6 relative overflow-hidden">

      {/* 🔥 GLOBAL GLOW */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#1EA64B]/10 blur-[160px] rounded-full"></div>

      <div className="relative z-10 max-w-[1100px] mx-auto">

        {/* ================= HERO ================= */}
        <div className="max-w-[750px] mb-16">

          <h1 className="heading text-4xl md:text-5xl text-white mb-5">
            Join Our <span className="text-[#1EA64B]">Team</span>
          </h1>

          <p className="text-gray-300 text-sm leading-relaxed">
            Be part of a dynamic team that's shaping the future of investment management in India.
            We're looking for passionate individuals who share our commitment to excellence and long-term value creation.
          </p>

        </div>

        {/* ================= WHY JOIN ================= */}
        <div>

          <h2 className="heading text-2xl md:text-3xl text-white text-center mb-12">
            Why Join ValueWise
          </h2>

          <div className="grid md:grid-cols-4 gap-6">

            {/* CARD 1 */}
            <div className="relative text-center p-6 rounded-2xl border border-[#1EA64B]/20 bg-gradient-to-br from-[#041A18] to-[#052f26] overflow-hidden">

              <div className="absolute -top-10 -right-10 w-[150px] h-[150px] bg-[#1EA64B]/20 blur-[100px] rounded-full"></div>

              <div className="relative z-10">

                <div className="w-14 h-14 mx-auto flex items-center justify-center rounded-full bg-[#1EA64B]/10 mb-4">
                  <TrendUp size={22} className="text-[#1EA64B]" />
                </div>

                <h3 className="text-white font-semibold mb-2">
                  Growth Opportunities
                </h3>

                <p className="text-gray-300 text-sm">
                  Work directly with senior leadership and gain exposure to institutional-grade investment management.
                </p>

              </div>
            </div>

            {/* CARD 2 */}
            <div className="relative text-center p-6 rounded-2xl border border-[#1EA64B]/20 bg-gradient-to-br from-[#041A18] to-[#052f26] overflow-hidden">

              <div className="absolute -top-10 -right-10 w-[150px] h-[150px] bg-[#1EA64B]/20 blur-[100px] rounded-full"></div>

              <div className="relative z-10">

                <div className="w-14 h-14 mx-auto flex items-center justify-center rounded-full bg-[#1EA64B]/10 mb-4">
                  <Users size={22} className="text-[#1EA64B]" />
                </div>

                <h3 className="text-white font-semibold mb-2">
                  Learning Culture
                </h3>

                <p className="text-gray-300 text-sm">
                  Continuous learning environment with access to research resources and market insights.
                </p>

              </div>
            </div>

            {/* CARD 3 */}
            <div className="relative text-center p-6 rounded-2xl border border-[#1EA64B]/20 bg-gradient-to-br from-[#041A18] to-[#052f26] overflow-hidden">

              <div className="absolute -top-10 -right-10 w-[150px] h-[150px] bg-[#1EA64B]/20 blur-[100px] rounded-full"></div>

              <div className="relative z-10">

                <div className="w-14 h-14 mx-auto flex items-center justify-center rounded-full bg-[#1EA64B]/10 mb-4">
                  <Briefcase size={22} className="text-[#1EA64B]" />
                </div>

                <h3 className="text-white font-semibold mb-2">
                  Meaningful Impact
                </h3>

                <p className="text-gray-300 text-sm">
                  Your work directly influences investment decisions and portfolio outcomes.
                </p>

              </div>
            </div>

            {/* CARD 4 */}
            <div className="relative text-center p-6 rounded-2xl border border-[#1EA64B]/20 bg-gradient-to-br from-[#041A18] to-[#052f26] overflow-hidden">

              <div className="absolute -top-10 -right-10 w-[150px] h-[150px] bg-[#1EA64B]/20 blur-[100px] rounded-full"></div>

              <div className="relative z-10">

                <div className="w-14 h-14 mx-auto flex items-center justify-center rounded-full bg-[#1EA64B]/10 mb-4">
                  <Heart size={22} className="text-[#1EA64B]" />
                </div>

                <h3 className="text-white font-semibold mb-2">
                  Collaborative Culture
                </h3>

                <p className="text-gray-300 text-sm">
                  Work in a supportive environment that values integrity, transparency, and teamwork.
                </p>

              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}