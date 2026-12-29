"use client";

import { motion } from "framer-motion";

const offerings = [
  {
    number: "1",
    title: "Growth Opportunities",
    description:
      "Work directly with senior leadership and gain exposure to institutional-grade investment management",
  },
  {
    number: "2",
    title: "Learning Environment",
    description:
      "Take on meaningful responsibilities in an organization that encourages continuous learning and practical experience",
  },
  {
    number: "3",
    title: "Meaningful Impact",
    description:
      "Your work directly influences investment decisions and portfolio outcomes",
  },
  {
    number: "4",
    title: "Collaborative Culture",
    description:
      "Work in an environment that values integrity, transparency, accountability, and teamwork",
  },
];

export default function Careershero() {
  return (
    <section className="relative flex sm:min-h-screen items-center overflow-hidden bg-white pt-32 pb-24 px-6">


      <div className="relative z-10 w-full max-w-[1200px] mx-auto">

        {/* ================= HERO ================= */}
        <div className="max-w-[750px] mb-7">

          <h1 className="heading text-[40px] leading-[1.05] sm:text-[50px] lg:text-[clamp(50px,4.7vw,62px)] text-[#0f1f1c]">
            Join Our <span className="text-[#1EA64B]">Team</span>
          </h1>



        </div>

         <p className="text-gray-600 text-[17px] leading-relaxed lg:text-[18px]">
            Be part of a dynamic team that's shaping the future of investment management in India.
            We're looking for passionate individuals who share our commitment to excellence and long-term value creation
          </p>

        {/* ================= WHY JOIN ================= */}
        <div className="mt-10">

          <h2 className="heading text-[28px] md:text-[34px] text-[#0f1f1c] text-center mb-8">
            What We Offer
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {offerings.map((item, index) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative text-center p-6 rounded-2xl border border-white box-white shadow-sm overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-[#1EA64B]/30"
              >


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

                  <h3 className="text-[18px] text-[#0f1f1c] font-semibold mb-2">
                    {item.title}
                  </h3>

                  <p className="text-gray-600 text-[15px] leading-relaxed">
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
