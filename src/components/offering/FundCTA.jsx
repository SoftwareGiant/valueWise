"use client";

import Link from "next/link";

export default function FundCTA() {
  return (
    <section className="bg-white px-6 py-20">
      <div className="mx-auto max-w-[1100px]">

        <div className="relative overflow-hidden rounded-3xl border border-[#1EA64B]/20 bg-gradient-to-r from-[#FAF6EA] to-[#FAF6EA] p-8 md:p-12">

          {/* Glow */}
          <div
            className="absolute -right-16 top-1/2 h-[280px] w-[280px] -translate-y-1/2 rounded-full bg-[#1EA64B]/10 blur-[120px]"
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">

            {/* Left */}
            <div className="max-w-[700px]">
             

              <h2 className="heading text-3xl md:text-4xl text-[#0f1f1c]">
                Interested to learn more about the fund?
              </h2>

              <p className="mt-5 text-sm leading-relaxed text-gray-600 md:text-[15px]">
             Reach out to us to receive detailed information on fund features, fees, and investment-related information.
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