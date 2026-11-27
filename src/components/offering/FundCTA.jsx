"use client";

import Link from "next/link";
import { ArrowRight } from "phosphor-react";

export default function FundCTA() {
  return (
    <section className="bg-white px-6 py-20">
      <div className="mx-auto max-w-[1100px]">

        <div className="relative overflow-hidden rounded-3xl border border-[#1EA64B]/20 box-white p-8 md:p-12">


          <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">

            {/* Left */}
            <div className="max-w-[700px]">
             

              <h2 className="heading text-3xl md:text-4xl text-[#0f1f1c]">
                Interested to learn more about the fund?
              </h2>

              <p className="mt-5 text-sm leading-relaxed text-gray-600 md:text-[15px]">
             Reach out to us to receive detailed information on fund features, fees, and investment-related information
              </p>
            </div>

            {/* Right */}
            <div className="flex flex-wrap gap-4">

              <Link
                href="/contact"
                className="btn-primary inline-flex items-center gap-2 rounded-xl px-7 py-3.5 text-sm font-medium"
              >
                Contact Us
                <ArrowRight size={16} weight="bold" aria-hidden="true" className="btn-arrow" />
              </Link>

              

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}