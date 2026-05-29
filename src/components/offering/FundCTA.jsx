"use client";

import Link from "next/link";

export default function FundCTA() {
  return (
    <section className="bg-[#041A18] px-6 py-20">
      <div className="mx-auto max-w-[1100px]">

        <div className="relative overflow-hidden rounded-3xl border border-[#1EA64B]/20 bg-gradient-to-r from-[#052824] to-[#041A18] p-8 md:p-12">

          {/* Glow */}
          <div
            className="absolute -right-16 top-1/2 h-[280px] w-[280px] -translate-y-1/2 rounded-full bg-[#1EA64B]/10 blur-[120px]"
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">

            {/* Left */}
            <div className="max-w-[700px]">
              <p className="mb-3 text-sm tracking-[3px] text-[#1EA64B]">
                FEATURED FUND
              </p>

              <h2 className="heading text-3xl md:text-4xl text-white">
                Interested in Learning More About the Fund?
              </h2>

              <p className="mt-5 text-sm leading-relaxed text-gray-400 md:text-[15px]">
             Connect with us to receive detailed information on fund features, fees, and investment-related details.
              </p>
            </div>

            {/* Right */}
            <div className="flex flex-wrap gap-4">

              <Link
                href="/contact"
                className="rounded-xl bg-[#1EA64B] px-7 py-3.5 text-sm font-medium text-white transition hover:opacity-90"
              >
                Contact Us →
              </Link>

              

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}