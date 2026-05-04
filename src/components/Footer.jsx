"use client";

import Image from "next/image";
import Link from "next/link";
import { Envelope, LinkedinLogo, TwitterLogo } from "phosphor-react";

export default function Footer() {
  return (
    <footer className="bg-[#041A18] pt-20 border-t border-t-emerald-800 pb-10 px-6 text-gray-300">
      <div className="max-w-[1100px] mx-auto">
        {/* 🔥 TOP GRID */}
        <div className="grid md:grid-cols-3 gap-10">
          {/* LEFT */}
          <div>
            <Image
              src="/mainlogo.png"
              alt="ValueWise"
              width={160}
              height={40}
            />

            <p className="mt-4 text-sm leading-relaxed text-gray-400">
              ValueWise Advisory LLP is a SEBI-registered investment management
              firm focused on delivering disciplined, research-driven investment
              solutions in Indian equity markets.
            </p>

            <p className="mt-4 text-xs text-gray-500">
              SEBI Registered Category III Alternative Investment Fund
            </p>
          </div>

          {/* CENTER LINKS */}
          <div>
            <h4 className="text-white font-medium mb-4">Quick Links</h4>

            <ul className="space-y-3 text-sm">
              {[
                { name: "About Us", href: "/about" },
                { name: "Our Offering", href: "/offering" },
                { name: "Newsletter & Fact Sheet", href: "/newsletter" },
                { name: "Careers", href: "/careers" },
                { name: "Contact Us", href: "/contact" },
              ].map((item, i) => (
                <li key={i}>
                  <Link
                    href={item.href}
                    className="flex items-center justify-between group cursor-pointer"
                  >
                    <span className="text-gray-400 group-hover:text-white transition">
                      {item.name}
                    </span>

                    <span className="opacity-0 group-hover:opacity-100 transition transform group-hover:translate-x-1">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* RIGHT CONTACT */}
          <div>
            <h4 className="text-white font-medium mb-4">Contact</h4>

            <div className="flex items-center gap-2 text-sm">
              <Envelope size={18} />
              <span>info@valuewise.in</span>
            </div>

            {/* SOCIAL */}
            <div className="flex gap-4 mt-5">
              <div className="w-9 h-9 flex items-center justify-center rounded-full bg-white/5 hover:bg-[#1EA64B]/20 transition cursor-pointer">
                <LinkedinLogo size={18} />
              </div>

              <div className="w-9 h-9 flex items-center justify-center rounded-full bg-white/5 hover:bg-[#1EA64B]/20 transition cursor-pointer">
                <TwitterLogo size={18} />
              </div>
            </div>
          </div>
        </div>

        {/* 🔥 DIVIDER */}
        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© 2026 ValueWise Advisory LLP. All rights reserved.</p>

          <div className="flex gap-4">
            <span className="hover:text-white cursor-pointer">
              Privacy Policy
            </span>
            <span className="hover:text-white cursor-pointer">
              Terms of Service
            </span>
            <span className="hover:text-white cursor-pointer">Disclaimer</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
