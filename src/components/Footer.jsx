"use client";

import Image from "next/image";
import Link from "next/link";

import {
  EnvelopeSimple,
  LinkedinLogo,
  Phone,
  YoutubeLogo,
} from "phosphor-react";

const entity = {
  name: "Valuewise Investment Managers LLP",
  address: [
    "Unit 1221, The Summit Business Bay",
    "Gundavali, Andheri East",
    "Mumbai - 400093, India",
  ],
  email: "investor_relations@valuewisecapital.com",
  // TODO: add the official landline before launch. An empty value is skipped.
  phone: "",
};

// Any row left with an empty value is skipped, so nothing unverified is
// published.
const regulatoryDetails = [
  { label: "Investment Manager", value: entity.name },
  { label: "LLPIN", value: "ACD – 3914" },
  { label: "", value: "Category III Alternative Investment Fund (AIF)" },
  { label: "Name of the AIF", value: "Value Wise Investment Trust" },
  { label: "SEBI Reg. No.", value: "IN/AIF3/23-24/1475" },
];

// TODO: add the YouTube channel URL to show that icon.
const socialLinks = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/valuewise-advisory-llp/",
    icon: LinkedinLogo,
  },
  {
    name: "YouTube",
    href: "",
    icon: YoutubeLogo,
  },
];

const quickLinks = [
  { name: "About Us", href: "/about" },
  { name: "Our Offering", href: "/offering" },
  { name: "Newsletter and Fact Sheet", href: "/newsletter" },
  { name: "Careers", href: "/careers" },
  { name: "Contact Us", href: "/contact" },
];

const legalLinks = [
  { name: "Privacy Policy", href: "#" },
  { name: "Terms of Service", href: "#" },
  { name: "Disclaimer", href: "#" },
];

export default function Footer() {
  const details = regulatoryDetails.filter((item) => item.value);
  const socials = socialLinks.filter((item) => item.href);

  return (
    <footer className="relative overflow-hidden border-t border-[#1EA64B]/10 bg-[#FAF6EA] px-6 pt-16 pb-8 text-gray-600">
      {/* 🔥 BACKGROUND GLOW */}
      <div
        className="absolute left-1/2 top-0 -translate-x-1/2 w-[500px] h-[500px] bg-[#1EA64B]/10 blur-[140px] rounded-full"
        aria-hidden="true"
      ></div>

      <div className="relative z-10 mx-auto max-w-[1200px]">
        {/* ================= TOP: IDENTITY + QUICK LINKS ================= */}
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr]">
          {/* ----- LOGO + ADDRESS ----- */}
          <div className="flex flex-col gap-7 sm:flex-row sm:gap-10">
            <Link
              href="/"
              aria-label="Go to the ValueWise home page"
              className="inline-block h-fit flex-shrink-0 rounded-sm focus:outline-none focus:ring-2 focus:ring-[#1EA64B]"
            >
              <Image
                src="/logo.png"
                alt="Valuewise Investment Managers LLP logo"
                width={264}
                height={45}
              />
            </Link>

            <div>
              <h2 className="heading text-[20px] font-semibold leading-snug text-[#1EA64B] md:text-[22px]">
                {entity.name}
              </h2>

              <address className="mt-4 space-y-1 text-sm not-italic leading-relaxed text-gray-600">
                {entity.address.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </address>

              <div className="mt-4 space-y-2 text-sm">
                {entity.phone && (
                  <p className="flex items-center gap-2 text-gray-600">
                    <Phone
                      size={16}
                      className="flex-shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      Tel:{" "}
                      <a
                        href={`tel:${entity.phone.replace(/\s/g, "")}`}
                        className="rounded-sm text-gray-600 underline underline-offset-4 transition hover:text-[#0f1f1c] focus:outline-none focus:ring-2 focus:ring-[#1EA64B]"
                      >
                        {entity.phone}
                      </a>
                    </span>
                  </p>
                )}

                <p className="flex items-center gap-2 text-gray-600">
                  <EnvelopeSimple
                    size={16}
                    className="flex-shrink-0"
                    aria-hidden="true"
                  />
                  <span className="break-all">
                    Email:{" "}
                    <a
                      href={`mailto:${entity.email}`}
                      className="rounded-sm text-gray-600 underline underline-offset-4 transition hover:text-[#0f1f1c] focus:outline-none focus:ring-2 focus:ring-[#1EA64B]"
                    >
                      {entity.email}
                    </a>
                  </span>
                </p>
              </div>
            </div>
          </div>

          {/* ----- QUICK LINKS ----- */}
          <div>
            <h2 className="mb-5 text-lg font-medium text-[#0f1f1c]">Quick Links</h2>

            <ul className="space-y-3 text-sm">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group flex items-center justify-between text-gray-600 transition hover:text-[#0f1f1c] focus:outline-none focus:ring-2 focus:ring-[#1EA64B] rounded-sm px-1 -mx-1"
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
        </div>

        {/* ================= REGULATORY DETAILS ================= */}
        <dl className="mt-10 space-y-2 border-t border-black/10 pt-8 text-sm leading-relaxed">
          {details.map((item) => (
            <div
              key={item.label || item.value}
              className="flex flex-wrap gap-x-2 gap-y-1"
            >
              {item.label && (
                <dt className="font-semibold text-[#0f1f1c]">{item.label}:</dt>
              )}
              <dd className="text-gray-600">{item.value}</dd>
            </div>
          ))}
        </dl>

        {/* ================= SOCIAL ================= */}
        {socials.length > 0 && (
          <div className="mt-7 flex items-center gap-3">
            {socials.map((item) => {
              const Icon = item.icon;

              return (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ValueWise on ${item.name}`}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#1EA64B]/20 bg-[#1EA64B]/10 text-[#1EA64B] transition hover:border-[#1EA64B]/40 hover:bg-[#1EA64B]/20 hover:text-[#0f1f1c] focus:outline-none focus:ring-2 focus:ring-[#1EA64B]"
                >
                  <Icon size={20} weight="fill" aria-hidden="true" />
                </a>
              );
            })}
          </div>
        )}

        {/* ================= DISCLAIMER ================= */}
        <div className="mt-8 text-xs leading-relaxed text-gray-500">
          Investments in securities markets are subject to market risks. Please
          read all related documents carefully before investing. Past
          performance may not be indicative of future results.
        </div>

        {/* ================= BOTTOM ================= */}
        <div className="mt-6 flex flex-col items-center justify-between gap-5 border-t border-black/10 pt-6 text-xs text-gray-500 md:flex-row">
          <p>© 2026 Valuewise Investment Managers LLP. All rights reserved.</p>

          {/* LEGAL */}
          <nav
            aria-label="Legal Navigation"
            className="flex flex-wrap items-center gap-4"
          >
            {legalLinks.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="transition hover:text-[#0f1f1c] focus:outline-none focus:ring-2 focus:ring-[#1EA64B] rounded-sm px-1"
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
