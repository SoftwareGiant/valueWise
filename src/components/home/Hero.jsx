"use client";

import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-screen pt-32 pb-40 bg-[#000103] text-white flex items-center overflow-hidden">
     
      {/* 🔥 CONTAINER */}
      <div className="max-w-[1200px] mx-auto w-full px-6 lg:px-10 grid lg:grid-cols-2 gap-16 items-center relative z-10">
        {/* LEFT SIDE */}
        <div className="max-w-[580px]">
          {/* badge */}
          <div className="mb-6">
            <span className="text-sm border border-[#1EA64B] text-[#1EA64B] px-4 py-1 rounded-full">
              SEBI Registered Category III AIF
            </span>
          </div>

          {/* heading */}
          <h1 className="heading text-[52px] lg:text-[64px] leading-[1.05]">
            Discovering Value in <br />
            <span className="text-[#1EA64B]">India’s Growth Story</span>
          </h1>

          {/* desc */}
          <p className="body-text text-gray-300 mt-6 text-[16px] leading-relaxed">
            Value Wise Undiscovered Fund specializes in long-short equity
            strategies, identifying high-potential businesses through
            disciplined research and active management.
          </p>

          {/* buttons */}
          <div className="mt-8 flex gap-4">
            <button className="bg-[#1EA64B] px-6 py-3 rounded-xl font-medium cursor-pointer">
              Learn More →
            </button>

            <button className="border border-gray-400 px-6 py-3 rounded-xl cursor-pointer">
              Get in Touch
            </button>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="relative  flex justify-center items-center">
          {/* IMAGE */}
          <Image
            src="/home/hero-bg.png"
            alt="hero"
            width={520}
            height={520}
            className="relative z-10 object-contain scale-110"
            priority
          />
        </div>
      </div>
    </section>
  );
}
