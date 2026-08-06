"use client";

import { Gear, Headset, Users } from "phosphor-react";

export default function TeamStructure() {
  return (
    <section className="bg-[#F5F7F6] py-20 px-6">

      <div className="max-w-[1100px] mx-auto">

        {/* 🔥 MAIN CARD */}
        <div className="bg-white rounded-2xl p-10 shadow-[0_10px_40px_rgba(0,0,0,0.05)]">

          {/* HEADING */}
          <h2 className="text-xl heading md:text-2xl font-semibold text-center text-[#0f1f1c]">
            Operations, Client Servicing and Support Team
          </h2>

          {/* SUBTEXT */}
          <p className="text-sm  text-gray-600 text-center mt-3 max-w-[600px] mx-auto">
            Our dedicated team of 7 professionals ensures seamless operations and exceptional client service.
          </p>

          {/* ITEMS */}
          <div className="grid md:grid-cols-3 gap-10 mt-10 text-center">

            {/* ITEM 1 */}
            <div>
              <div className="w-14 h-14 mx-auto flex items-center justify-center rounded-full bg-[#1EA64B]/15">
                <Gear size={22} className="text-[#1EA64B]" />
              </div>

              <h3 className="mt-4 font-medium text-[#0f1f1c]">
               TeamStructure
              </h3>

              <p className="text-sm text-gray-500 mt-1">
                3 Members
              </p>
            </div>

            {/* ITEM 2 */}
            <div>
              <div className="w-14 h-14 mx-auto flex items-center justify-center rounded-full bg-[#1EA64B]/15">
                <Headset size={22} className="text-[#1EA64B]" />
              </div>

              <h3 className="mt-4 font-medium text-[#0f1f1c]">
             Ops and Compliance 
              </h3>

              <p className="text-sm text-gray-500 mt-1">
                2 Members
              </p>
            </div>

            {/* ITEM 3 */}
            <div>
              <div className="w-14 h-14 mx-auto flex items-center justify-center rounded-full bg-[#1EA64B]/15">
                <Users size={22} className="text-[#1EA64B]" />
              </div>

              <h3 className="mt-4 font-medium text-[#0f1f1c]">
               Client Servicing 
              </h3>

              <p className="text-sm text-gray-500 mt-1">
                2 Members
              </p>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}