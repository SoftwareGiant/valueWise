"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "phosphor-react";

export default function Hero() {
  return (
    <section className="relative flex sm:min-h-screen items-center overflow-hidden  px-6 bg-[#FAF6EA] pb-24 pt-32 text-[#0f1f1c]">
      <div className="relative z-10 mx-auto grid w-full max-w-[1200px] items-center gap-12 lg:grid-cols-2">
        <div className="max-w-[580px]">
          <h1 className="heading text-balance text-[40px] leading-[1.05] sm:text-[50px] lg:text-[clamp(50px,4.7vw,62px)]">
            Investing in India’s Growth Story
            <span className="mt-6 block text-[21px] font-medium leading-[1.35] text-[#1EA64B] sm:text-[24px] lg:text-[25px]">
              Focus on bottom-up research and sector-agnostic portfolio
              approach
            </span>
          </h1>

         

          <p className="body-text mt-7 text-[17px] leading-relaxed lg:text-[18px] text-gray-600 sm:text-justify">
            Valuewise Investment Managers LLP is a boutique investment
            management firm focusing on combining disciplined research, deep
            market expertise, and prudent risk management to create long-term
            wealth
          </p>

    

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/offering"
              className="btn-primary inline-flex items-center gap-2 rounded-xl px-6 py-3 font-medium"
            >
              Explore our approach
              <ArrowRight
                size={18}
                weight="bold"
                aria-hidden="true"
                className="btn-arrow"
              />
            </Link>

            <Link
              href="/contact"
              className="btn-secondary rounded-xl px-6 py-3 font-medium"
            >
              Get in Touch
            </Link>
          </div>
        </div>

        <div className="mx-auto hidden w-full max-w-[540px] sm:flex items-center justify-center">
          <Image
            src="/home/w.svg"
            alt="Abstract investment-themed illustration for ValueWise"
            width={483}
            height={278}
            sizes="(max-width: 1280px) 90vw, 540px"
            className="h-auto w-full object-contain"
            unoptimized
            priority
          />
        </div>
      </div>
    </section>
  );
}
