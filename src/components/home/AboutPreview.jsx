"use client";
import Link from "next/link";
import Image from "next/image";

export default function AboutPreview() {
  return (
    <section className="relative bg-[#041A18] py-28  px-6  overflow-hidden">

      {/* 🔥 BACKGROUND GLOW */}
      <div className="absolute left-[30%] top-0 w-[500px] h-[500px] bg-[#1EA64B]/10 blur-[160px] rounded-full" aria-hidden="true"></div>

      <div className="relative z-10 max-w-[1100px]  mx-auto grid md:grid-cols-2 gap-16 items-center">

        {/* ================= LEFT ================= */}
        <div>

          <p className="text-[#1EA64B] text-sm mb-4 tracking-[2px]">
            WHO WE ARE
          </p>

          <h2 className="heading text-[42px] md:text-[56px] text-white leading-[1.1] mb-6">
            Building Wealth <br />
            Through{" "}
            <span className="text-[#1EA64B]">
              Discipline and <br /> Research
            </span>
          </h2>

          {/* small underline */}
          <div className="w-14 h-[2px] bg-[#1EA64B] mb-6" aria-hidden="true"></div>

          <p className="text-gray-300 text-[15px] leading-relaxed mb-8 max-w-[520px]">
            ValueWise Advisory LLP is a research-driven investment firm focused
            on long-term wealth creation through disciplined equity investing,
            strong risk management, and deep market understanding.
          </p>

          {/* CTA */}
          <Link 
            href="/about"
            className="inline-block bg-[#1EA64B] cursor-pointer px-7 py-3 rounded-lg text-sm font-medium hover:opacity-90 transition focus:outline-none focus:ring-2 focus:ring-[#1EA64B] focus:ring-offset-2 focus:ring-offset-[#041A18]"
          >
            Learn More <span className="sr-only">about ValueWise Advisory</span> →
          </Link>

        </div>

        {/* ================= RIGHT ================= */}
        <div className="relative hidden md:block">

          {/* OUTER GLOW BOX */}
          <div className="rounded-3xl p-[1px] bg-gradient-to-br from-[#1EA64B]/40 to-transparent">

            {/* INNER CONTAINER */}
            <div className="rounded-3xl bg-[#041A18]/80 backdrop-blur-xl p-6">

              {/* IMAGE FULL SIZE */}
              <Image
                src="/home/about.png"
                alt="ValueWise investment strategy illustration"
                width={700}
                height={500}
                className="rounded-2xl w-full h-auto object-cover"
              />

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}