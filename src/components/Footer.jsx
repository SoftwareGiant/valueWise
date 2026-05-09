"use client";

import Image from "next/image";
import Link from "next/link";

import {
  Envelope,
  LinkedinLogo,
  TwitterLogo,
  MapPin,
  Phone,
} from "phosphor-react";

const quickLinks = [
  { name: "About Us", href: "/about" },
  { name: "Our Offering", href: "/offering" },
  { name: "Newsletter & Fact Sheet", href: "/newsletter" },
  { name: "Careers", href: "/careers" },
  { name: "Contact Us", href: "/contact" },
];

const legalLinks = [
  { name: "Privacy Policy", href: "#" },
  { name: "Terms of Service", href: "#" },
  { name: "Disclaimer", href: "#" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[#1EA64B]/10 bg-[#041A18] px-6 pt-20 pb-10 text-gray-300">

      {/* 🔥 BACKGROUND GLOW */}
      <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[500px] h-[500px] bg-[#1EA64B]/10 blur-[140px] rounded-full" aria-hidden="true"></div>

      <div className="relative z-10 mx-auto max-w-[1200px]">

        {/* ================= TOP ================= */}
        <div className="grid gap-12 md:grid-cols-[1.2fr_0.8fr_1fr]">

          {/* ================= BRAND ================= */}
          <div>

            <Link href="/" aria-label="Go to the ValueWise home page" className="inline-block focus:outline-none focus:ring-2 focus:ring-[#1EA64B] rounded-sm">
              <Image
                src="/mainlogo.png"
                alt="ValueWise Advisory LLP logo"
                width={170}
                height={45}
              />
            </Link>

            <p className="mt-5 text-sm leading-relaxed text-gray-400 max-w-[420px]">
              ValueWise Advisory LLP is a SEBI-registered investment management
              firm focused on delivering disciplined, research-driven investment
              solutions in Indian equity markets.
            </p>

            {/* TRUST */}
            <div className="mt-5 inline-flex items-center rounded-full border border-[#1EA64B]/20 bg-[#1EA64B]/10 px-4 py-2 text-xs text-[#9FE0B4]">
              SEBI Registered Category III AIF
            </div>

          </div>

          {/* ================= QUICK LINKS ================= */}
          <div>

            <h2 className="mb-5 text-lg font-medium text-white">
              Quick Links
            </h2>

            <ul className="space-y-3 text-sm">

              {quickLinks.map((item) => (
                <li key={item.href}>

                  <Link
                    href={item.href}
                    className="group flex items-center justify-between text-gray-400 transition hover:text-white focus:outline-none focus:ring-2 focus:ring-[#1EA64B] rounded-sm px-1 -mx-1"
                  >

                    <span>{item.name}</span>

                    <span className="translate-x-0 opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
                      →
                    </span>

                  </Link>

                </li>
              ))}

            </ul>

          </div>

          {/* ================= CONTACT ================= */}
          <div>

            <h2 className="mb-5 text-lg font-medium text-white">
              Contact
            </h2>

            <div className="space-y-4 text-sm">

              {/* EMAIL */}
              <a
                href="mailto:info@valuewise.in"
                className="flex w-fit items-start gap-3 text-gray-400 transition hover:text-white focus:outline-none focus:ring-2 focus:ring-[#1EA64B] rounded-sm px-1 -mx-1"
              >
                <Envelope size={18} className="mt-0.5 flex-shrink-0" />
                <span>info@valuewise.in</span>
              </a>

              {/* PHONE */}
              <div className="flex items-start gap-3 text-gray-400">
                <Phone size={18} className="mt-0.5 flex-shrink-0" />
                <span>+91 98765 43210</span>
              </div>

              {/* ADDRESS */}
              <div className="flex items-start gap-3 text-gray-400">
                <MapPin size={18} className="mt-0.5 flex-shrink-0" />

                <span>
                  
                  Mumbai, Maharashtra, India
                </span>
              </div>

            </div>

            {/* SOCIAL */}
            <div className="mt-6 flex gap-4">

              <a
                href="#"
                aria-label="Visit ValueWise on LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 transition hover:border-[#1EA64B]/30 hover:bg-[#1EA64B]/10 focus:outline-none focus:ring-2 focus:ring-[#1EA64B]"
              >
                <LinkedinLogo size={18} />
              </a>

              <a
                href="#"
                aria-label="Visit ValueWise on X"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 transition hover:border-[#1EA64B]/30 hover:bg-[#1EA64B]/10 focus:outline-none focus:ring-2 focus:ring-[#1EA64B]"
              >
                <TwitterLogo size={18} />
              </a>

            </div>

          </div>

        </div>

        {/* ================= DISCLAIMER ================= */}
        <div className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-3 text-xs leading-relaxed text-gray-500 backdrop-blur">

          Investments in securities markets are subject to market risks.
          Please read all related documents carefully before investing.
          Past performance may not be indicative of future results.

        </div>

        {/* ================= BOTTOM ================= */}
        <div className="mt-8 flex flex-col items-center justify-between gap-5 border-t border-white/10 pt-6 text-xs text-gray-500 md:flex-row">

          <p>
            © 2026 ValueWise Advisory LLP. All rights reserved.
          </p>

          {/* LEGAL */}
          <nav
            aria-label="Legal Navigation"
            className="flex flex-wrap items-center gap-4"
          >

            {legalLinks.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="transition hover:text-white focus:outline-none focus:ring-2 focus:ring-[#1EA64B] rounded-sm px-1"
              >
                {item.name}
              </Link>
            ))}

          </nav>

        </div>

      </div>

    </footer>
  );
}