// "use client";

// export default function OurTeam() {
//   return (
//     <section className="relative bg-[#F5F7F6] py-20 px-6">

//       <div className="max-w-[1100px] mx-auto">

//         {/* 🔥 HEADING */}
//         <h2 className="heading text-3xl md:text-4xl text-[#0f1f1c] mb-10">
//           Our Team
//         </h2>

//         {/* 🔥 CARD */}
//         <div className="relative rounded-2xl border border-[#1EA64B]/20 bg-white p-8 md:p-10 flex flex-col md:flex-row gap-8 shadow-[0_10px_40px_rgba(0,0,0,0.05)] overflow-hidden">

//           {/* 🔥 SOFT GLOW (subtle for light bg) */}
//           <div className="absolute -left-20 top-1/2 -translate-y-1/2 w-[250px] h-[250px] bg-[#1EA64B]/10 blur-[100px] rounded-full"></div>

//           {/* 🔥 AVATAR */}
//           <div className="relative z-10 flex-shrink-0">
//             <div className="w-[90px] h-[90px] rounded-full bg-[#1EA64B] flex items-center justify-center text-white text-2xl font-semibold shadow-[0_10px_25px_rgba(30,166,75,0.4)]">
//               SK
//             </div>
//           </div>

//           {/* 🔥 CONTENT */}
//           <div className="relative z-10">

//             <h3 className="heading text-xl md:text-2xl text-[#0f1f1c]">
//               Sudhir Kedia
//             </h3>

//             <p className="text-[#1EA64B] text-sm mt-1">
//               Co-Founder, Chief Executive Officer & Chief Investment Officer
//             </p>

//             <div className="mt-5 space-y-4 text-gray-600 text-sm leading-relaxed">

//               <p>
//                 Sudhir Kedia, Co-founder, shoulders responsibility as CEO & CIO. He is a seasoned investment professional with more than two decades of experience in the Indian capital markets, with deep expertise in equity research, portfolio construction, and active fund management.
//               </p>

//               <p>
//                 He is a Chartered Accountant (CA), Cost and Management Accountant (CMA), and an MBA. Over the course of his career, he has been associated with leading asset management companies such as ASK Investment Managers, Mirae Asset Mutual Fund, Principal Mutual Fund, and Sundaram Mutual Fund.
//               </p>

//               <p>
//                 At Sundaram Mutual Fund, his last assignment, he managed multiple diversified and hybrid equity schemes across the cap curve, including Large Cap, Focused, Flexi Cap, ELSS, and Equity Savings Fund. During this period, he was managing assets exceeding USD 1.5 billion, reflecting strong capabilities in navigating varied market environments and investment cycles.
//               </p>

//               <p>
//                 At ValueWise Advisory LLP, Sudhir Kedia is responsible for setting the firm’s investment philosophy, overseeing research and portfolio strategy, and ensuring disciplined risk management aligned with client interests.
//               </p>

//             </div>

//           </div>

//         </div>

//       </div>

//     </section>
//   );
// }



"use client";

import {
  Quotes,
  ArrowRight,
  Briefcase,
  ChartLineUp,
} from "phosphor-react";
import Image from "next/image";
import Link from "next/link";

export default function DirectorsNote() {
  return (
    <section className="relative overflow-hidden bg-[#F5F7F6] py-24 px-6">

      {/* 🔥 SOFT GLOW */}
      <div className="absolute right-0 top-0 w-[400px] h-[400px] bg-[#1EA64B]/10 blur-[120px] rounded-full" aria-hidden="true"></div>

      <div className="relative z-10 max-w-[1100px] mx-auto">

        {/* ================= HEADING ================= */}
        <div className="mb-14">

          <p className="text-[#1EA64B] text-sm tracking-[3px] mb-3">
            LEADERSHIP
          </p>

          <h2 className="heading text-[38px] md:text-[54px] text-[#0f1f1c] leading-[1.1]">
            Director’s <span className="text-[#1EA64B]">Note</span>
          </h2>

            <div className="w-16 h-[3px] bg-[#1EA64B] mt-6 mb-8" aria-hidden="true"></div>

        </div>

        {/* ================= MAIN CARD ================= */}
        <div className="relative overflow-hidden rounded-[32px] border border-[#1EA64B]/10 bg-white shadow-[0_20px_60px_rgba(0,0,0,0.06)]">

          {/* glow */}
          <div className="absolute -left-20 top-1/2 -translate-y-1/2 w-[260px] h-[260px] bg-[#1EA64B]/10 blur-[100px] rounded-full" aria-hidden="true"></div>

          <div className="relative z-10 grid lg:grid-cols-[340px_1fr]">

            {/* ================= LEFT ================= */}
            <div className="relative border-b lg:border-b-0 lg:border-r border-[#1EA64B]/10 bg-gradient-to-b from-[#f8fffb] to-white p-8 md:p-10">

              {/* IMAGE */}
              <div className="relative">

                <div className="absolute -inset-3 bg-[#1EA64B]/10 blur-2xl rounded-[28px]" aria-hidden="true"></div>

                <div className="relative overflow-hidden rounded-[28px] border border-[#1EA64B]/10">
                  <Image
                    src="/home/ceoimg1.jpg"
                    alt="Sudhir Kedia"
                    width={500}
                    height={600}
                    className="h-[300px] w-full object-cover"
                  />
                </div>

              </div>

              {/* NAME */}
              <div className="mt-7">

                <h3 className="heading text-2xl text-[#0f1f1c]">
                  Sudhir Kedia
                </h3>

                <p className="text-[#1EA64B] text-sm mt-2 leading-relaxed">
                  Co-Founder, Chief Executive Officer and Chief Investment Officer
                </p>

              </div>

              {/* STATS */}
              <div className="mt-8 grid grid-cols-2 gap-4">

                <div className="rounded-2xl border border-[#1EA64B]/10 bg-[#F7FBF8] p-4">
                  <Briefcase
                    size={24}
                    weight="duotone"
                    className="text-[#1EA64B] mb-3"
                    aria-hidden="true"
                  />

                  <h4 className="text-[#0f1f1c] font-semibold text-lg">
                    20+ Years
                  </h4>

                  <p className="text-gray-500 text-xs mt-1">
                    Market Experience
                  </p>
                </div>

                <div className="rounded-2xl border border-[#1EA64B]/10 bg-[#F7FBF8] p-4">
                  <ChartLineUp
                    size={24}
                    weight="duotone"
                    className="text-[#1EA64B] mb-3"
                    aria-hidden="true"
                  />

                  <h4 className="text-[#0f1f1c] font-semibold text-lg">
                    $1.5B+
                  </h4>

                  <p className="text-gray-500 text-xs mt-1">
                    Assets Managed
                  </p>
                </div>

              </div>

            </div>

            {/* ================= RIGHT ================= */}
            <div className="p-8 md:p-12">

              {/* quote icon */}
              <div className="w-14 h-14 rounded-2xl bg-[#1EA64B]/10 flex items-center justify-center mb-8">
                <Quotes
                  size={28}
                  weight="fill"
                  className="text-[#1EA64B]"
                  aria-hidden="true"
                />
              </div>

              {/* CONTENT */}
              <div className="space-y-5 text-gray-600 leading-relaxed text-[15px]">

                <p>
                  Sudhir Kedia, Co-founder, shoulders responsibility as CEO
                  and CIO. He is a seasoned investment professional with more than
                  two decades of experience in the Indian capital markets, with
                  deep expertise in equity research, portfolio construction, and
                  active fund management.
                </p>

                <p>
                  He is a Chartered Accountant (CA), Cost and Management
                  Accountant (CMA), and an MBA. Over the course of his career,
                  he has been associated with leading asset management companies
                  such as ASK Investment Managers, Mirae Asset Mutual Fund,
                  Principal Mutual Fund, and Sundaram Mutual Fund.
                </p>

                <p>
                  At Sundaram Mutual Fund, his last assignment, he managed
                  multiple diversified and hybrid equity schemes across the cap
                  curve, including Large Cap, Focused, Flexi Cap, ELSS, and
                  Equity Savings Fund.
                </p>

                <p>
                  During this period, he managed assets exceeding USD 1.5
                  billion, reflecting strong capabilities in navigating varied
                  market environments and investment cycles.
                </p>

                <p>
                  At ValueWise Advisory LLP, Sudhir Kedia is responsible for
                  setting the firm’s investment philosophy, overseeing research
                  and portfolio strategy, and ensuring disciplined risk
                  management aligned with client interests.
                </p>

              </div>

              {/* CTA */}
              <div className="mt-10">

                <Link 
                  href="/contact" 
                  className="relative inline-block bg-[#1EA64B] px-7 py-3 rounded-xl text-sm font-medium overflow-hidden group cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#1EA64B] focus:ring-offset-2 focus:ring-offset-white"
                >

                    {/* glow */}
                    <span className="absolute inset-0 bg-[#1EA64B] blur-md opacity-40 group-hover:opacity-70 transition" aria-hidden="true"></span>

                    <span className="relative z-10 flex items-center gap-2 text-white">
                      Connect With Us
                      <ArrowRight size={18} aria-hidden="true" />
                    </span>

                </Link>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}