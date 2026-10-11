"use client";

import { motion } from "framer-motion";

const offerings = [
  {
    number: "1",
    title: "Growth Opportunities",
    description:
      "Work directly with senior leadership and gain exposure to institutional-grade investment management.",
  },
  {
    number: "2",
    title: "Learning Environment",
    description:
      "Take on meaningful responsibilities in an organization that encourages continuous learning and practical experience.",
  },
  {
    number: "3",
    title: "Meaningful Impact",
    description:
      "Your work directly influences investment decisions and portfolio outcomes.",
  },
  {
    number: "4",
    title: "Collaborative Culture",
    description:
      "Work in an environment that values integrity, transparency, accountability, and teamwork.",
  },
];

export default function Careershero() {
  return (
    <section className="bg-[#FAF6EA] pt-28 pb-24 px-6 relative overflow-hidden">

      {/* 🔥 GLOBAL GLOW */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#1EA64B]/10 blur-[160px] rounded-full"></div>

      <div className="relative z-10 max-w-[1100px] mx-auto">

        {/* ================= HERO ================= */}
        <div className="max-w-[750px] mb-16">

          <h1 className="heading text-[42px] md:text-[64px]  text-[#0f1f1c] mb-5">
            Join Our <span className="text-[#1EA64B]">Team</span>
          </h1>



        </div>

         <p className="text-gray-600 text-sm leading-relaxed">
            Be part of a dynamic team that's shaping the future of investment management in India.
            We're looking for passionate individuals who share our commitment to excellence and long-term value creation.
          </p>

        {/* ================= WHY JOIN ================= */}
        <div>

          <h2 className="heading text-2xl md:text-3xl text-[#0f1f1c] text-center mb-12">
            What We Offer
          </h2>

          <div className="grid md:grid-cols-4 gap-6">

            {offerings.map((item, index) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative text-center p-6 rounded-2xl border border-[#1EA64B]/20 bg-gradient-to-br from-white to-[#FAF6EA] overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-[#1EA64B]/30"
              >

                <div
                  className="absolute -top-10 -right-10 w-[150px] h-[150px] bg-[#1EA64B]/20 blur-[100px] rounded-full"
                  aria-hidden="true"
                ></div>

                <div className="relative z-10">

                  {/* NUMBER */}
                  <div
                    className="w-14 h-14 mx-auto flex items-center justify-center rounded-full border border-[#1EA64B]/20 bg-[#1EA64B]/10 mb-4"
                    aria-hidden="true"
                  >
                    <span className="text-[#1EA64B] text-xl font-semibold leading-none">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="text-[#0f1f1c] font-semibold mb-2">
                    {item.title}
                  </h3>

                  <p className="text-gray-600 text-sm leading-relaxed">
                    {item.description}
                  </p>

                </div>
              </motion.div>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
}
