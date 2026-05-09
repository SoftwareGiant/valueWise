"use client";

import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative flex sm:min-h-screen items-center overflow-hidden  px-6 bg-[#000103] pb-40 pt-32 text-white">
      <div className="relative z-10 mx-auto grid w-full max-w-[1100px] items-center gap-16 lg:grid-cols-2 ">
        <div className="max-w-[580px]">
          <div className="mb-6">
            <span className="rounded-full border border-[#1EA64B] px-4 py-1 text-sm text-[#1EA64B]">
              SEBI Registered Category III AIF
            </span>
          </div>

          <h1 className="heading text-[52px] leading-[1.05] lg:text-[64px]">
            Discovering Value in <br />
            <span className="text-[#1EA64B]">India's Growth Story</span>
          </h1>

          <p className="body-text mt-6 text-[16px] leading-relaxed text-gray-300">
            Value Wise Undiscovered Fund specializes in long-short equity
            strategies, identifying high-potential businesses through
            disciplined research and active management.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/offering"
              className="rounded-xl bg-[#1EA64B] px-6 py-3 font-medium focus:outline-none focus:ring-2 focus:ring-[#1EA64B] focus:ring-offset-2 focus:ring-offset-[#000103]"
            >
              Learn More
            </Link>

            <Link
              href="/contact"
              className="rounded-xl border border-gray-400 px-6 py-3 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#000103]"
            >
              Get in Touch
            </Link>
          </div>
        </div>

        <div className="relative hidden sm:flex items-center justify-center">
          <Image
            src="/home/hero-bg.png"
            alt="Abstract investment-themed illustration for ValueWise"
            width={520}
            height={520}
            className="relative z-10 scale-110 object-contain"
            priority
          />
        </div>
      </div>
    </section>
  );
}
