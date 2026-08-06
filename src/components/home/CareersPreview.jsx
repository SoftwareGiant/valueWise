"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { Users, Briefcase } from "phosphor-react";

export default function CareersPreview() {
  return (
    <section className="relative bg-[#041A18] py-24  px-6 overflow-hidden">

      {/* 🔥 BACKGROUND GLOW */}
      <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[600px] h-[600px] bg-[#1EA64B]/10 blur-[160px] rounded-full" aria-hidden="true"></div>

      <div className="relative z-10 max-w-[1100px]  sm:mx-auto sm:text-center">

        {/* 🔥 TAG */}
        <p className="text-[#1EA64B] text-sm tracking-[2px] mb-3">
          CAREERS
        </p>

        {/* 🔥 HEADING */}
        <h2 className="heading text-[40px] md:text-[52px] text-white leading-[1.1] mb-6">
          Build Your Career With{" "}
          <span className="text-[#1EA64B]">ValueWise</span>
        </h2>
        <div className="w-12 h-[3px] bg-[#1EA64B] sm:mx-auto mb-4 rounded" aria-hidden="true"></div>

        {/* 🔥 DESCRIPTION */}
        <p className="text-gray-300 text-[15px] max-w-[600px] mx-auto mb-10">
          Join a team driven by research, discipline, and long-term thinking.
          Work on impactful investment strategies and grow alongside industry experts.
        </p>

        {/* 🔥 CARDS */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">

          {/* CARD 1 */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0 }}
            className="group relative rounded-2xl border border-[#1EA64B]/20 bg-gradient-to-br from-[#041A18] to-[#052f26] p-6 text-left overflow-hidden hover:-translate-y-2 transition duration-500"
          >

            <div className="absolute -top-16 -right-16 w-[200px] h-[200px] bg-[#1EA64B]/20 blur-[120px] rounded-full opacity-0 group-hover:opacity-100 transition" aria-hidden="true"></div>

            <div className="relative z-10">
              <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-[#1EA64B]/10 text-[#1EA64B] mb-4">
                <Users size={22} aria-hidden="true" />
              </div>

              <h3 className="text-white font-semibold mb-2">
                Collaborative Culture
              </h3>

              <p className="text-gray-300 text-sm">
                Work in a high-trust environment with strong mentorship and teamwork.
              </p>
            </div>
          </motion.div>

          {/* CARD 2 */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="group relative rounded-2xl border border-[#1EA64B]/20 bg-gradient-to-br from-[#041A18] to-[#052f26] p-6 text-left overflow-hidden hover:-translate-y-2 transition duration-500"
          >

            <div className="absolute -top-16 -right-16 w-[200px] h-[200px] bg-[#1EA64B]/20 blur-[120px] rounded-full opacity-0 group-hover:opacity-100 transition" aria-hidden="true"></div>

            <div className="relative z-10">
              <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-[#1EA64B]/10 text-[#1EA64B] mb-4">
                <Briefcase size={22} aria-hidden="true" />
              </div>

              <h3 className="text-white font-semibold mb-2">
                Meaningful Impact
              </h3>

              <p className="text-gray-300 text-sm">
                Contribute directly to investment decisions and portfolio outcomes.
              </p>
            </div>
          </motion.div>

        </div>

        {/* 🔥 CTA BUTTONS */}
        <div className="flex flex-row items-center justify-start  gap-4">

          <Link 
            href="/careers"
            className="inline-block relative cursor-pointer bg-[#1EA64B] px-7 py-3 rounded-lg text-sm font-medium overflow-hidden group focus:outline-none focus:ring-2 focus:ring-[#1EA64B] focus:ring-offset-2 focus:ring-offset-[#041A18]"
          >
              
              <span className="absolute inset-0 bg-[#1EA64B] blur-md opacity-40 group-hover:opacity-70 transition" aria-hidden="true"></span>

              <span className="relative z-10">
                    Explore Careers →
              </span>

          </Link>


        </div>

      </div>
    </section>
  );
}