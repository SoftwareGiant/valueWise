"use client";

import { ChartBar, TrendUp, Users } from "phosphor-react";

export default function Stats() {
  return (
    <div className="relative -mt-16 bg-[#000103] sm:bg-transparent  -mb-40 pb-10 sm:pb-20  z-20 px-6">
      
      <div className="max-w-[1100px]  mx-auto">
        
        <div className="bg-gradient-to-r from-[#041A18] to-[#052f26] border border-[#1EA64B]/20 backdrop-blur-xl rounded-2xl px-8 py-8 shadow-[0_20px_60px_rgba(0,0,0,0.6)]">

          <div className="grid md:grid-cols-3">

            {/* ITEM */}
            <div className="flex items-center gap-4 px-4 md:border-r border-white/10">
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-[#1EA64B]/10">
                <ChartBar size={26} weight="duotone" className="text-[#1EA64B]" />
              </div>

              <div>
                <h3 className="text-[26px] font-semibold text-white">₹100 Cr+</h3>
                <p className="text-sm text-gray-400">
                  Assets Under Management
                </p>
              </div>
            </div>

            {/* ITEM */}
            <div className="flex items-center gap-4 px-4 md:border-r border-white/10">
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-[#1EA64B]/10">
                <TrendUp size={26} weight="duotone" className="text-[#1EA64B]" />
              </div>

              <div>
                <h3 className="text-[26px] font-semibold text-white">30±5</h3>
                <p className="text-sm text-gray-400">
                  High-Conviction Stocks
                </p>
              </div>
            </div>

            {/* ITEM */}
            <div className="flex items-center gap-4 px-4">
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-[#1EA64B]/10">
                <Users size={26} weight="duotone" className="text-[#1EA64B]" />
              </div>

              <div>
                <h3 className="text-[26px] font-semibold text-white">20+ Years</h3>
                <p className="text-sm text-gray-400">
                  Combined Team Experience
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}