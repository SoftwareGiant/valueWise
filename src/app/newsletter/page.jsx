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
        <section className="relative overflow-hidden bg-[#FAF6EA] px-6 pb-24 pt-28">
          <div className="absolute left-1/2 top-0 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-[#1EA64B]/10 blur-[160px]"></div>

          <div className="relative z-10 mx-auto max-w-[1100px]">
            <div className="mb-14 max-w-[800px]">
              <h1 className="heading mb-4 text-4xl text-[#0f1f1c] md:text-5xl">
                <span className="text-[#1EA64B]">Factsheet</span>
              </h1>
              <p className="text-sm leading-relaxed text-gray-600">
                Access monthly factsheets to stay updated on fund performance,
                portfolio composition, and key metrics.
              </p>
            </div>

            <div className="grid gap-8">
              <div className="max-w-[600px] rounded-2xl border border-[#1EA64B]/20 bg-gradient-to-br from-white to-[#FAF6EA] p-8">
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1EA64B]/10">
                    <FileText
                      size={20}
                      className="text-[#1EA64B]"
                      aria-hidden="true"
                    />
                  </div>
                  <h2 className="text-lg font-semibold text-[#0f1f1c]">
                    Fact Sheet
                  </h2>
                </div>

                <div className="mb-6 rounded-lg border border-[#1EA64B]/20 bg-[#1EA64B]/10 p-4 text-sm text-gray-600">
                  Click on any month below to request the factsheet via email.
                </div>

                <ul className="space-y-3">
                  {months.map((item) => (
                    <li
                      key={item}
                      className="flex items-center justify-between rounded-lg border border-black/10 px-4 py-3 transition hover:border-[#1EA64B]/30"
                    >
                      <span className="text-sm text-gray-600">{item}</span>

                      <button
                        type="button"
                        className="text-sm cursor-pointer text-[#1EA64B] hover:underline"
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
