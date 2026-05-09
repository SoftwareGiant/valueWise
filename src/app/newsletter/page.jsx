"use client";

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { EnvelopeSimple, FileText } from "phosphor-react";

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
        <section className="relative overflow-hidden bg-[#041A18] px-6 pb-24 pt-28">
          <div className="absolute left-1/2 top-0 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-[#1EA64B]/10 blur-[160px]"></div>

          <div className="relative z-10 mx-auto max-w-[1100px]">
            <div className="mb-14 max-w-[800px]">
              <h1 className="heading mb-4 text-4xl text-white md:text-5xl">
                Newsletter & <span className="text-[#1EA64B]">Fact Sheet</span>
              </h1>

              <p className="text-sm leading-relaxed text-gray-300">
                Stay updated with our latest insights, market analysis, and fund
                performance reports.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
              <div className="rounded-2xl border border-[#1EA64B]/20 bg-gradient-to-br from-[#041A18] to-[#052f26] p-8">
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1EA64B]/10">
                    <EnvelopeSimple
                      size={20}
                      className="text-[#1EA64B]"
                      aria-hidden="true"
                    />
                  </div>
                  <h2 className="text-lg font-semibold text-white">Newsletter</h2>
                </div>

                <p className="mb-6 text-sm text-gray-300">
                  Subscribe to our newsletter for regular updates on market
                  trends, investment insights, and fund performance.
                </p>

                <form className="space-y-4" aria-label="Newsletter signup">
                  <div>
                    <label
                      htmlFor="newsletter-name"
                      className="mb-2 block text-sm text-gray-300"
                    >
                      Full Name
                    </label>
                    <input
                      id="newsletter-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      className="w-full rounded-lg border border-white/10 bg-transparent px-4 py-3 text-sm text-white focus:border-[#1EA64B] focus:outline-none focus:ring-2 focus:ring-[#1EA64B]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="newsletter-email"
                      className="mb-2 block text-sm text-gray-300"
                    >
                      Email Address
                    </label>
                    <input
                      id="newsletter-email"
                      name="email"
                      type="email"
                      required
                      aria-required="true"
                      autoComplete="email"
                      className="w-full rounded-lg border border-white/10 bg-transparent px-4 py-3 text-sm text-white focus:border-[#1EA64B] focus:outline-none focus:ring-2 focus:ring-[#1EA64B]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="newsletter-phone"
                      className="mb-2 block text-sm text-gray-300"
                    >
                      Phone Number
                    </label>
                    <input
                      id="newsletter-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      className="w-full rounded-lg border border-white/10 bg-transparent px-4 py-3 text-sm text-white focus:border-[#1EA64B] focus:outline-none focus:ring-2 focus:ring-[#1EA64B]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="mt-2 cursor-pointer w-full rounded-lg bg-[#1EA64B] py-3 text-sm font-medium transition hover:opacity-90"
                  >
                    Subscribe to Newsletter
                  </button>
                </form>

                <div className="mt-10 border-t border-white/10 pt-6">
                  <h3 className="mb-4 text-sm font-medium text-white">
                    Newsletter Archive
                  </h3>

                  <ul className="space-y-3 text-sm">
                    {["May 2026", "April 2026"].map((item) => (
                      <li key={item}>
                        <a
                          href="#"
                          className="flex justify-between text-gray-300 transition hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1EA64B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#041A18]"
                        >
                          <span>{item}</span>
                          <span className="text-[#1EA64B]">View</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="rounded-2xl border border-[#1EA64B]/20 bg-gradient-to-br from-[#041A18] to-[#052f26] p-8">
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1EA64B]/10">
                    <FileText
                      size={20}
                      className="text-[#1EA64B]"
                      aria-hidden="true"
                    />
                  </div>
                  <h2 className="text-lg font-semibold text-white">Fact Sheet</h2>
                </div>

                <p className="mb-6 text-sm text-gray-300">
                  Access monthly fact sheets containing detailed fund performance,
                  portfolio composition, and key metrics.
                </p>

                <div className="mb-6 rounded-lg border border-[#1EA64B]/20 bg-[#1EA64B]/10 p-4 text-sm text-gray-300">
                  Click on any month below to request the fact sheet via email.
                  We'll send it to you promptly.
                </div>

                <ul className="space-y-3">
                  {months.map((item) => (
                    <li
                      key={item}
                      className="flex items-center justify-between rounded-lg border border-white/10 px-4 py-3 transition hover:border-[#1EA64B]/30"
                    >
                      <span className="text-sm text-gray-300">{item}</span>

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
