"use client";
import Link from "next/link";

export default function NewsletterPreview() {
  return (
    <section className="relative bg-[#F5F7F6] pt-28 pb-48 px-6 overflow-hidden">

      {/* 🔥 SOFT GLOW */}
      <div
        className="absolute left-1/2 top-0 -translate-x-1/2 w-[700px] h-[700px] bg-[#1EA64B]/10 blur-[180px] rounded-full"
        aria-hidden="true"
      ></div>

      <div className="relative z-10 max-w-[900px] sm:mx-auto sm:text-center">

        {/* TAG */}
        <p className="text-[#1EA64B] text-sm tracking-[3px] mb-4">
          NEWSLETTER
        </p>

        {/* HEADING */}
        <h2 className="heading text-[42px] md:text-[56px] text-[#0f1f1c] leading-[1.15] mb-6">
          Stay Updated with{" "}
          <span className="text-[#1EA64B]">Market Insights</span>
        </h2>

        <div
          className="w-12 h-[3px] bg-[#1EA64B] sm:mx-auto my-4 rounded"
          aria-hidden="true"
        ></div>

        {/* DESC */}
        <p className="text-gray-600 text-[15px] max-w-[520px] mx-auto mb-10 leading-relaxed">
          Get exclusive investment insights, market trends and fund updates
          delivered directly to your inbox.
        </p>

        {/* 🔥 CTA BUTTON */}
        <Link
          href="/newsletter"
          className="inline-block relative bg-[#1EA64B] px-8 py-3.5 rounded-xl text-sm font-medium overflow-hidden group focus:outline-none focus:ring-2 focus:ring-[#1EA64B] focus:ring-offset-2 focus:ring-offset-[#F5F7F6]"
        >

          {/* glow */}
          <span
            className="absolute inset-0 bg-[#1EA64B] blur-md opacity-40 group-hover:opacity-70 transition"
            aria-hidden="true"
          ></span>

          <span className="relative cursor-pointer z-10 flex items-center gap-2 justify-center text-white">
            Subscribe to Newsletter →
          </span>

        </Link>

      </div>
    </section>
  );
}