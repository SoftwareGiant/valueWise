"use client";

import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative flex sm:min-h-screen items-center overflow-hidden  px-6 bg-[#FAF6EA] pb-40 pt-32 text-[#0f1f1c]">
      <div className="relative z-10 mx-auto grid w-full max-w-[1100px] items-center gap-16 lg:grid-cols-2 ">
        <div className="max-w-[580px]">
          <h1 className="heading text-balance text-[38px] leading-[1.05] sm:text-[46px] lg:text-[54px]">
            Investing in India’s Growth Story.
            <span className="mt-4 block text-[19px] font-medium leading-[1.35] text-[#1EA64B] lg:text-[22px]">
              Focus on bottom-up Research and Sector Agnostic Portfolio
              approach
            </span>
          </h1>

         

          <p className="body-text mt-5 text-[16px] leading-relaxed text-gray-600 sm:text-justify">
            Valuewise Investment Managers LLP is a boutique investment manager focusing on
            combining disciplined research, deep market expertise and prudent
            risk management to create long-term wealth.{" "}
          </p>

           <div className="mt-6">
            <div className="inline-flex max-w-full items-center rounded-lg border border-[#1EA64B]/40 bg-[#1EA64B]/10 px-4 py-2">
              <p className="text-sm leading-relaxed text-[#15803D]">
                Investment Manager to Value Wise Investment Trust, a
                <span className="font-medium text-[#0f1f1c]">
                  {" "}
                  SEBI-registered Category III AIF
                </span>
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/offering"
              className="rounded-xl bg-[#1EA64B] px-6 py-3 font-medium focus:outline-none focus:ring-2 focus:ring-[#1EA64B] focus:ring-offset-2 focus:ring-offset-white"
            >
              Explore our approach
            </Link>

            <Link
              href="/contact"
              className="rounded-xl border border-[#0f1f1c]/30 px-6 py-3 focus:outline-none focus:ring-2 focus:ring-[#1EA64B] focus:ring-offset-2 focus:ring-offset-white"
            >
              Get in Touch
            </Link>
          </div>
        </div>

        <div className="relative mx-auto hidden aspect-[5/3] w-full max-w-[440px] sm:flex items-center justify-center overflow-hidden">
          <Image
            src="/home/w.png"
            alt="Abstract investment-themed illustration for ValueWise"
            fill
            sizes="(max-width: 1280px) 40vw, 440px"
            className="relative z-10 object-cover"
            priority
          />
        </div>
      </div>
    </section>
  );
}
