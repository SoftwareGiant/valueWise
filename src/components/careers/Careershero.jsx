"use client";

import { motion } from "framer-motion";
import {
  TrendUp,
  GraduationCap,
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

          <h1 className="heading text-[42px] md:text-[64px]  text-white mb-5">
            Join Our <span className="text-[#1EA64B]">Team</span>
          </h1>

         

        </div>

         <p className="text-gray-300 text-sm leading-relaxed">
            Be part of a dynamic team that's shaping the future of investment management in India.
            We're looking for passionate individuals who share our commitment to excellence and long-term value creation.
          </p>

        {/* ================= WHY JOIN ================= */}
        <div>

          <h2 className="heading text-2xl md:text-3xl text-white text-center mb-12">
            What We Offer
          </h2>

          <div className="grid md:grid-cols-4 gap-6">

            {/* CARD 1 */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0 }}
              className="relative text-center p-6 rounded-2xl border border-[#1EA64B]/20 bg-gradient-to-br from-[#041A18] to-[#052f26] overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-[#1EA64B]/30"
            >

              <div className="absolute -top-10 -right-10 w-[150px] h-[150px] bg-[#1EA64B]/20 blur-[100px] rounded-full"></div>

              <div className="relative z-10">

                <div className="w-14 h-14 mx-auto flex items-center justify-center rounded-full bg-[#1EA64B]/10 mb-4">
                  <TrendUp size={22} className="text-[#1EA64B]" />
                </div>

                <h3 className="text-white font-semibold mb-2">
                  Growth Opportunities
                </h3>

                <p className="text-gray-300 text-sm leading-relaxed">
              Work directly with senior leadership and gain exposure to institutional-grade investment management.   </p>

              </div>
            </motion.div>

            {/* CARD 2 */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="relative text-center p-6 rounded-2xl border border-[#1EA64B]/20 bg-gradient-to-br from-[#041A18] to-[#052f26] overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-[#1EA64B]/30"
            >

              <div className="absolute -top-10 -right-10 w-[150px] h-[150px] bg-[#1EA64B]/20 blur-[100px] rounded-full"></div>

              <div className="relative z-10">

                <div className="w-14 h-14 mx-auto flex items-center justify-center rounded-full bg-[#1EA64B]/10 mb-4">
                  <GraduationCap size={22} className="text-[#1EA64B]" />
                </div>

                <h3 className="text-white font-semibold mb-2">
              Learning Environment
                </h3>

                <p className="text-gray-300 text-sm">
              Take on meaningful responsibilities in an organization that encourages continuous learning and practical experience.</p>

              </div>
            </motion.div>

            {/* CARD 3 */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative text-center p-6 rounded-2xl border border-[#1EA64B]/20 bg-gradient-to-br from-[#041A18] to-[#052f26] overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-[#1EA64B]/30"
            >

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
            </motion.div>

            {/* CARD 4 */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="relative text-center p-6 rounded-2xl border border-[#1EA64B]/20 bg-gradient-to-br from-[#041A18] to-[#052f26] overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-[#1EA64B]/30"
            >

              <div className="absolute -top-10 -right-10 w-[150px] h-[150px] bg-[#1EA64B]/20 blur-[100px] rounded-full"></div>

              <div className="relative z-10">

                <div className="w-14 h-14 mx-auto flex items-center justify-center rounded-full bg-[#1EA64B]/10 mb-4">
                  <Heart size={22} className="text-[#1EA64B]" />
                </div>

                <h3 className="text-white font-semibold mb-2">
                  Collaborative Culture
                </h3>

                <p className="text-gray-300 text-sm">
              Work in an environment that values integrity, transparency, accountability, and teamwork. </p>

              </div>
            </motion.div>

          </div>

        </div>

      </div>
    </section>
  );
}