"use client";

import Link from "next/link";
import { ArrowRight } from "phosphor-react";

export default function CTA() {
  return (
    <section className="relative bg-white px-6 py-24">
      <div className="relative z-20">
        <div className="mx-auto max-w-[1200px] ">
          <div className="relative overflow-hidden rounded-2xl border border-[#1EA64B]/20 box-white p-10 md:p-14">
            <div className="relative z-10 mr-auto max-w-[700px] text-left">
              <h2 className="heading text-[32px] leading-snug text-[#0f1f1c] md:text-[44px]">
                Ready to Invest with{" "}
                <span className="text-[#15803D]">Valuewise?</span>
              </h2>
              <p className="body-text mt-4 text-[17px] leading-relaxed lg:text-[18px] text-[#1f2d2a]">
               Kindly contact us to understand our investment theme and process
              </p>

              <Link
                href="/contact"
                className="btn-primary mt-6 inline-flex items-center gap-2 rounded-lg px-7 py-3 text-base font-medium"
              >
                Invest Now
                <ArrowRight size={16} weight="bold" aria-hidden="true" className="btn-arrow" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
