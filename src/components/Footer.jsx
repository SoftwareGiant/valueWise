"use client";

import Image from "next/image";
import Link from "next/link";
import { Envelope, LinkedinLogo, TwitterLogo } from "phosphor-react";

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
    <footer className="border-t border-t-emerald-800 bg-[#041A18] px-6 pb-10 pt-20 text-gray-300">
      <div className="mx-auto max-w-[1100px]">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <Link href="/" aria-label="Go to the ValueWise home page">
              <Image
                src="/mainlogo.png"
                alt="ValueWise Advisory LLP logo"
                width={160}
                height={40}
              />
            </Link>

            <p className="mt-4 text-sm leading-relaxed text-gray-400">
              ValueWise Advisory LLP is a SEBI-registered investment management
              firm focused on delivering disciplined, research-driven investment
              solutions in Indian equity markets.
            </p>

            <p className="mt-4 text-xs text-gray-500">
              SEBI Registered Category III Alternative Investment Fund
            </p>
          </div>

          <div>
            <h2 className="mb-4 font-medium text-white">Quick Links</h2>

            <ul className="space-y-3 text-sm">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group flex items-center justify-between"
                  >
                    <span className="text-gray-400 transition group-hover:text-white">
                      {item.name}
                    </span>

                    <span
                      aria-hidden="true"
                      className="translate-x-0 opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100"
                    >
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-4 font-medium text-white">Contact</h2>

            <a
              href="mailto:info@valuewise.in"
              className="flex items-center gap-2 text-sm hover:text-white"
            >
              <Envelope size={18} aria-hidden="true" />
              <span>info@valuewise.in</span>
            </a>

            <div className="mt-5 flex gap-4">
              <a
                href="#"
                aria-label="Visit ValueWise on LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 transition hover:bg-[#1EA64B]/20"
              >
                <LinkedinLogo size={18} aria-hidden="true" />
              </a>

              <a
                href="#"
                aria-label="Visit ValueWise on X"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 transition hover:bg-[#1EA64B]/20"
              >
                <TwitterLogo size={18} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-gray-500 md:flex-row">
          <p>© 2026 ValueWise Advisory LLP. All rights reserved.</p>

          <nav aria-label="Legal" className="flex gap-4">
            {legalLinks.map((item) => (
              <a key={item.name} href={item.href} className="hover:text-white">
                {item.name}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
