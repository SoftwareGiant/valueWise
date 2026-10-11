"use client";

import Image from "next/image";

export default function LeadershipHero() {
  return (
    <div className="overflow-hidden rounded-[32px] border border-[#1EA64B]/20 bg-gradient-to-br from-[#FAF6EA] to-[#FAF6EA]">
      <div className="flex flex-col-reverse sm:grid  lg:grid-cols-[1fr_360px]">
        {/* CONTENT */}
        <div className="p-8 md:p-10">
          <p className="text-[#1EA64B] text-sm tracking-[2px]">CEO and CIO</p>

          <h3 className="heading mt-2 text-3xl text-[#0f1f1c]">Sudhir Kedia</h3>

          {/* <div className="mt-5 flex flex-wrap gap-3">

            <span className="rounded-full bg-[#1EA64B]/10 px-4 py-2 text-sm text-[#1EA64B]">
              20+ Years Experience
            </span>

            <span className="rounded-full bg-[#1EA64B]/10 px-4 py-2 text-sm text-[#1EA64B]">
              $1B+ AUM Managed
            </span>

            <span className="rounded-full bg-[#1EA64B]/10 px-4 py-2 text-sm text-[#1EA64B]">
              CA • CMA • MBA
            </span>

          </div> */}

          <div className="mt-8 space-y-4 text-gray-600 leading-relaxed">
            <p>
              Sudhir Kedia is the co-founder of Valuewise Investment Managers LLP. He is a
              seasoned investment professional with nearly two decades of rich
              experience in the Indian capital markets, with immense expertise
              in equity research and active fund management. His educational
              qualification includes Chartered Accountant (CA), Cost and
              Management Accounting (CMA), and an MBA.{" "}
            </p>

            <p>
              Mr. Kedia has worked in esteemed Mutual Funds and PMS houses
              during his career. He was associated with ASK Investment Managers,
              Mirae Mutual Fund, Principal Mutual Fund, and Sundaram Mutual
              Fund, which was his last assignment.
            </p>

            <p>
              His sharp analytical skills and ability to navigate various market
              cycles enabled him to manage many diversified and hybrid schemes
              across the cap curve. At Sundaram Mutual Fund, he has managed
              various schemes such as Large Cap Fund, Focused Fund, and Flexi
              Cap Fund, ELSS Tax Saver Fund, and Equity Savings Fund. He has
              managed over $1 billion in Assets Under Management (AUM).
            </p>

            <p>
              At Sundaram Mutual Fund, he managed Large Cap Fund, Focused Fund,
              Flexi Cap Fund, ELSS Tax Saver Fund, and Equity Savings Fund with
              over $1 billion in Assets Under Management.
            </p>
          </div>
        </div>

        {/* IMAGE */}
        <div className="relative min-h-[500px]">
          <Image
            src="/about/sudhir.jpg"
            alt="Sudhir Kedia"
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 500px"
            className="object-contain xl:object-cover"
          />
        </div>
      </div>
    </div>
  );
}
