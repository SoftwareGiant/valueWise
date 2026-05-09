"use client";

import Link from "next/link";

export default function CTA() {
  return (
    <section className="relative  px-6">
      <div className="relative z-20 -mt-32">
        <div className="mx-auto max-w-[1100px] ">
          <div className="relative overflow-hidden rounded-2xl border border-[#1EA64B]/20 bg-gradient-to-r from-[#041A18] to-[#052f26] p-10 md:p-14">
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-cover bg-left opacity-30"
              style={{ backgroundImage: "url('/home/about.png')" }}
            />

            <div
              aria-hidden="true"
              className="absolute right-[-120px] top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-[#1EA64B]/30 blur-[140px]"
            ></div>

            <div className="relative z-10 mr-auto max-w-[520px] text-left">
              <h2 className="heading text-2xl leading-snug text-white md:text-3xl">
                Ready to Invest with <span className="text-[#1EA64B]">ValueWise?</span>
              </h2>

              <p className="body-text mt-4 text-sm leading-relaxed text-gray-300">
                Explore our investment strategies and discover how we can help you
                achieve your financial goals.
              </p>

              <Link
                href="/contact"
                className="mt-6 inline-flex rounded-lg bg-[#1EA64B] px-7 py-3 text-sm font-medium text-white transition hover:bg-[#1EA64B]/90 focus:outline-none focus:ring-2 focus:ring-[#1EA64B] focus:ring-offset-2 focus:ring-offset-[#041A18]"
              >
                Invest Now
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
