"use client";

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { FileText } from "phosphor-react";

export default function page() {
  const months = [
    "May 2026",
    "April 2026",
    "March 2026",
    "February 2026",
    "January 2026",
    "December 2025",
    "November 2025",
  ];

  return (
    <div>
      <Navbar />
      <main id="main-content">
        <section className="relative sm:min-h-screen overflow-hidden bg-white px-6 pb-24 pt-32 lg:pt-40">

          <div className="relative z-10 mx-auto max-w-[1200px]">
            <div className="mb-14">
              <h1 className="heading mb-7 text-[40px] leading-[1.05] sm:text-[50px] lg:text-[clamp(50px,4.7vw,62px)] text-[#0f1f1c]">
                Factsheet
              </h1>
              <p className="text-pretty text-[17px] leading-relaxed lg:text-[18px] text-gray-600">
                Access monthly factsheets to stay updated on fund performance,
                portfolio composition, and key metrics.
              </p>
            </div>

            <div className="grid gap-8">
              {/* right edge lines up with the navbar's Invest Now button */}
              <div className="rounded-2xl lg:mr-4 min-[78rem]:mr-10 border border-white box-white shadow-sm p-5 sm:p-8">
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1EA64B]/10">
                    <FileText
                      size={20}
                      className="text-[#1EA64B]"
                      aria-hidden="true"
                    />
                  </div>
                  <h2 className="text-2xl font-semibold text-[#0f1f1c]">
                    Fact Sheet
                  </h2>
                </div>

                <div className="mb-6 rounded-lg border border-white box-white shadow-sm p-4 text-base text-gray-600">
                  Click on any month below to request the factsheet via email
                </div>

                <ul className="space-y-3">
                  {months.map((item) => (
                    <li
                      key={item}
                      className="flex items-center justify-between gap-3 rounded-lg border border-black/10 px-4 py-3 transition hover:border-[#1EA64B]/30"
                    >
                      <span className="whitespace-nowrap text-[15px] text-gray-600 sm:text-base">{item}</span>

                      <button
                        type="button"
                        className="whitespace-nowrap text-[15px] sm:text-base cursor-pointer text-[#1EA64B] hover:underline"
                      >
                        Request via Email
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
