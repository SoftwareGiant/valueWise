"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "phosphor-react";

export default function Hero() {
  return (
    <section className="relative flex sm:min-h-screen items-center overflow-hidden  px-6 bg-[#FAF6EA] pb-40 pt-32 text-[#0f1f1c]">
      <div className="relative z-10 mx-auto grid w-full max-w-[1100px] items-center gap-16 lg:grid-cols-2 ">
        <div className="max-w-[580px]">
          <h1 className="heading text-balance text-[38px] leading-[1.05] sm:text-[46px] lg:text-[54px]">
            Investing in India’s Growth Story
            <span className="mt-4 block text-[19px] font-medium leading-[1.35] text-[#1EA64B] lg:text-[22px]">
              Focus on bottom-up research and sector agnostic portfolio
              approach
            </span>
          </h1>

         

          <p className="body-text mt-5 text-[16px] leading-relaxed text-gray-600 sm:text-justify">
            Valuewise Investment Managers LLP is a boutique investment manager focusing on
            combining disciplined research, deep market expertise and prudent
            risk management to create long-term wealth{" "}
          </p>

    

          <div className="mt-8 flex flex-wrap gap-4">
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

        <div className="mx-auto hidden w-full max-w-[483px] sm:flex items-center justify-center">
          <Image
            src="/home/w.png"
            alt="Abstract investment-themed illustration for ValueWise"
            width={483}
            height={278}
            sizes="(max-width: 1280px) 40vw, 483px"
            className="h-auto w-full object-contain"
            unoptimized
            priority
          />
        </div>
      </div>
    </section>
  );
}
