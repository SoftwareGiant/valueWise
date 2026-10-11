"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { List, X } from "phosphor-react";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Our Offering", href: "/offering" },
    { name: "Fact Sheet", href: "/newsletter" },
    { name: "Careers", href: "/careers" },
    { name: "Contact Us", href: "/contact" },
  ];

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <header className="fixed left-0 top-0 z-50 w-full">
      <div className="border-b border-black/10 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex h-[86px] max-w-[1200px] items-center justify-between px-6 lg:px-10">
          <Link
            href="/"
            aria-label="Go to the ValueWise home page"
  className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1EA64B] rounded-sm"
          >
            <Image
              src="/logo.png"
              alt="Valuewise Investment Managers LLP logo"
              width={234}
              height={40}
              className="h-8 w-auto sm:h-10"
              priority
            />
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-6 text-[15px] font-medium text-gray-600 md:flex"
          >
            {navLinks.map((item) => {
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`group relative transition focus:outline-none   rounded-sm px-1 ${
                    isActive ? "text-[#0f1f1c]" : "hover:text-[#0f1f1c]"
                  }`}
                >
                  {item.name}
                  <span
                    aria-hidden="true"
                    className={`absolute -bottom-2 left-0 h-[2px] bg-[#1EA64B] transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  ></span>
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:flex">
            <Link
              href="/contact"
              className="group relative overflow-hidden rounded-lg bg-[#1EA64B] px-6 py-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:ring-[#1EA64B]"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-[#1EA64B] opacity-40 blur-md transition group-hover:opacity-70"
              ></span>
              <span className="relative z-10">Invest Now</span>
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Open navigation menu"
            className="text-2xl text-[#0f1f1c] md:hidden focus:outline-none focus:ring-2 focus:ring-[#1EA64B] rounded-md p-1"
          >
            <List size={28} aria-hidden="true" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-black"
            />

            <motion.div
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-labelledby="mobile-menu-title"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3 }}
              className="fixed right-0 top-0 z-50 flex h-full w-[80%] max-w-[320px] flex-col bg-[#FAF6EA] p-6"
            >
              <div className="mb-10 flex items-center justify-between">
                <h2
                  id="mobile-menu-title"
                  className="text-lg font-semibold text-[#0f1f1c]"
                >
                  Menu
                </h2>

                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close navigation menu"
                  className="focus:outline-none focus:ring-2 focus:ring-[#1EA64B] rounded-md p-1"
                >
                  <X size={26} className="text-[#0f1f1c]" aria-hidden="true" />
                </button>
              </div>

              <nav
                aria-label="Mobile"
                className="flex flex-col gap-6 text-[16px] text-gray-600"
              >
                {navLinks.map((item) => {
                  const isActive = pathname === item.href;

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      className={`transition focus:outline-none focus:ring-2 focus:ring-[#1EA64B] rounded-sm px-1 ${
                        isActive ? "text-[#0f1f1c]" : "hover:text-[#0f1f1c]"
                      }`}
                    >
                      {item.name}
                    </Link>
                  );
                })}
              </nav>

              <Link
                href="/contact"
                className="mt-10 rounded-lg bg-[#1EA64B] py-3 text-center text-sm font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:ring-[#1EA64B]"
              >
                Invest Now
              </Link>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
