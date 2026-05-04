"use client";

import Image from "next/image";

export default function CTA() {
  return (
    <section className="relative   ">
      
      {/* FLOATING CARD */}
      <div className="relative z-20 -mt-32  px-6">
        
        <div className="max-w-[1100px]  mx-auto">
          
          <div className=" relative overflow-hidden rounded-2xl border border-[#1EA64B]/20 bg-gradient-to-r from-[#041A18] to-[#052f26] p-10 md:p-14">

            {/* 🔥 BACKGROUND IMAGE (IMPORTANT FIX) */}
            <div
              className="absolute inset-0 opacity-30 bg-cover bg-left"
              style={{ backgroundImage: "url('/home/chess.png')" }}
            />

            {/* 🔥 DARK OVERLAY (TEXT READABLE BANANE KE LIYE) */}


            {/* 🔥 RIGHT SIDE GLOW */}
            <div className="absolute right-[-120px] top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#1EA64B]/30 blur-[140px] rounded-full"></div>

            {/* CONTENT */}
            <div className="relative z-10 max-w-[520px] ml-auto text-left">
              
              <h2 className="heading text-2xl md:text-3xl text-white leading-snug">
                Ready to Invest with{" "}
                <span className="text-[#1EA64B]">ValueWise?</span>
              </h2>

              <p className="body-text mt-4 text-gray-300 text-sm leading-relaxed">
                Explore our investment strategies and discover how we can help you achieve your financial goals.
              </p>

              <button className="cursor-pointer mt-6 bg-[#1EA64B] px-7 py-3 rounded-lg text-sm font-medium text-white hover:bg-[#1EA64B]/90 transition">
                Invest Now →
              </button>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}