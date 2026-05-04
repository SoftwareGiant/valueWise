"use client";

export default function OurTeam() {
  return (
    <section className="relative bg-[#F5F7F6] py-20 px-6">

      <div className="max-w-[1100px] mx-auto">

        {/* 🔥 HEADING */}
        <h2 className="heading text-3xl md:text-4xl text-[#0f1f1c] mb-10">
          Our Team
        </h2>

        {/* 🔥 CARD */}
        <div className="relative rounded-2xl border border-[#1EA64B]/20 bg-white p-8 md:p-10 flex flex-col md:flex-row gap-8 shadow-[0_10px_40px_rgba(0,0,0,0.05)] overflow-hidden">

          {/* 🔥 SOFT GLOW (subtle for light bg) */}
          <div className="absolute -left-20 top-1/2 -translate-y-1/2 w-[250px] h-[250px] bg-[#1EA64B]/10 blur-[100px] rounded-full"></div>

          {/* 🔥 AVATAR */}
          <div className="relative z-10 flex-shrink-0">
            <div className="w-[90px] h-[90px] rounded-full bg-[#1EA64B] flex items-center justify-center text-white text-2xl font-semibold shadow-[0_10px_25px_rgba(30,166,75,0.4)]">
              SK
            </div>
          </div>

          {/* 🔥 CONTENT */}
          <div className="relative z-10">

            <h3 className="heading text-xl md:text-2xl text-[#0f1f1c]">
              Sudhir Kedia
            </h3>

            <p className="text-[#1EA64B] text-sm mt-1">
              Co-Founder, Chief Executive Officer & Chief Investment Officer
            </p>

            <div className="mt-5 space-y-4 text-gray-600 text-sm leading-relaxed">

              <p>
                Sudhir Kedia, Co-founder, shoulders responsibility as CEO & CIO. He is a seasoned investment professional with more than two decades of experience in the Indian capital markets, with deep expertise in equity research, portfolio construction, and active fund management.
              </p>

              <p>
                He is a Chartered Accountant (CA), Cost and Management Accountant (CMA), and an MBA. Over the course of his career, he has been associated with leading asset management companies such as ASK Investment Managers, Mirae Asset Mutual Fund, Principal Mutual Fund, and Sundaram Mutual Fund.
              </p>

              <p>
                At Sundaram Mutual Fund, his last assignment, he managed multiple diversified and hybrid equity schemes across the cap curve, including Large Cap, Focused, Flexi Cap, ELSS, and Equity Savings Fund. During this period, he was managing assets exceeding USD 1.5 billion, reflecting strong capabilities in navigating varied market environments and investment cycles.
              </p>

              <p>
                At ValueWise Advisory LLP, Sudhir Kedia is responsible for setting the firm’s investment philosophy, overseeing research and portfolio strategy, and ensuring disciplined risk management aligned with client interests.
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}