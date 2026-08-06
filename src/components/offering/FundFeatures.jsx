"use client";

import { motion } from "framer-motion";
import {
  Stack,
  TrendUp,
  ShieldCheck,
  CurrencyCircleDollar,
  Lock,
  Door,
  FileText,
} from "phosphor-react";

export default function FundFeatures() {
  const keyInformation = [
    {
      icon: Stack,
      title: "Fund Category",
      value: "Category III Alternative Investment Fund",
    },
    {
      icon: TrendUp,
      title: "Strategy",
      value: "Long-Short Equity Strategy",
    },
    {
      icon: ShieldCheck,
      title: "Structure",
      value: "Open Ended",
    },
    {
      icon: CurrencyCircleDollar,
      title: "Minimum Investment",
      value: "₹1 Crore",
    },
  ];

  const features = [
    {
      icon: Lock,
      title: "Lock-in Period",
      value: "1 Year from date of allotment",
    },
    {
      icon: Door,
      title: "Exit Load",
      value: "Applicable before lock-in completion",
    },
    {
      icon: FileText,
      title: "Exit Fee",
      value: "As specified in PPM",
    },
    {
      value: "Monthly post-tax NAV reporting",
    },
  ];

  return (
    <section className="bg-[#F5F7F6] px-6 py-20">
      <div className="mx-auto max-w-[1100px]">
        <div className="mb-10">
          <h2 className="heading text-[38px] md:text-[56px] text-[#1EA64B] leading-[1.1]">
            Fund Features
          </h2>
        </div>

        <div className="overflow-hidden rounded-3xl border border-[#1EA64B]/15 bg-white shadow-[0_15px_40px_rgba(0,0,0,0.06)]">
          <div className="grid lg:grid-cols-2">
            {/* LEFT */}
            <div className="border-b lg:border-b-0 lg:border-r border-[#E8ECEA] p-8">
              {/* Badge */}
              <div className="inline-flex items-center rounded-full bg-[#1EA64B]/10 px-3 py-1 text-xs font-medium text-[#1EA64B]">
                Featured Fund
              </div>

              {/* Heading */}
              <h3 className="mt-4 text-2xl font-semibold text-[#0f1f1c]">
                Value Wise Undiscovered Fund
              </h3>

              {/* Description */}
              <p className="mt-4 text-sm leading-relaxed text-gray-600">
                A SEBI registered Category III Alternative Investment Fund
                Scheme aiming to generate superior risk-adjusted returns over
                the medium to long term by identifying alpha generating
                businesses.
              </p>

              {/* Fund Objective */}
              <div className="mt-8 rounded-2xl border border-[#E8ECEA] bg-[#F8FAF9] p-5">
                <h4 className="font-semibold text-[#0f1f1c]">Fund Objective</h4>

                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  Generate long-term capital appreciation through a disciplined,
                  research-driven investment approach focused on identifying
                  high-quality businesses.
                </p>
              </div>

              {/* Highlight Cards */}
              <div className="mt-6 grid grid-cols-2 gap-3">
                

                <div className="rounded-xl border border-[#E8ECEA] bg-[#F8FAF9] p-4">
                  <p className="text-xs text-gray-500">Benchmark</p>

                  <p className="mt-1 text-sm font-semibold text-[#0f1f1c]">
                    NSE500 TRI
                  </p>
                </div>

                <div className="rounded-xl border border-[#E8ECEA] bg-[#F8FAF9] p-4">
                  <p className="text-xs text-gray-500">Inception Date</p>

                  <p className="mt-1 text-sm font-semibold text-[#0f1f1c]">
                    17 Dec 2024
                  </p>
                </div>
              </div>
            </div>

            {/* RIGHT */}
            <div className="p-8">
              {/* KEY INFO */}
              <h3 className="text-xl font-semibold text-[#0f1f1c]">
                Key Information
              </h3>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {keyInformation.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: 24 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="rounded-xl border border-[#E8ECEA] bg-[#F8FAF9] p-4 transition duration-300 hover:-translate-y-1"
                    >


                      <p className="text-sm font-medium leading-relaxed text-[#0f1f1c]">
                        {item.value}
                      </p>
                    </motion.div>
                  );
                })}
              </div>

              {/* FUND FEATURES */}
              <h3 className="mt-8 text-xl font-semibold text-[#0f1f1c]">
                Fund Features
              </h3>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {features.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <motion.div
                      key={item.title ?? item.value}
                      initial={{ opacity: 0, y: 24 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="rounded-xl border border-[#E8ECEA] bg-[#F8FAF9] p-4 transition duration-300 hover:-translate-y-1"
                    >
                      <p className="text-sm font-medium leading-relaxed text-[#0f1f1c]">
                        {item.value}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <p className="mt-5 text-sm text-gray-500">
          Please refer to the Private Placement Memorandum (PPM) for further details.
        </p>
      </div>
    </section>
  );
}
