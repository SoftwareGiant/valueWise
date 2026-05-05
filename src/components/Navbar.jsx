"use client";

import { useState } from "react";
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
    { name: "Newsletter & Fact Sheet", href: "/newsletter" },
    { name: "Careers", href: "/careers" },
    { name: "Contact Us", href: "/contact" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50">

      {/* NAVBAR */}
      <div className="backdrop-blur-xl bg-[#041A18]/60 border-b border-white/10">
        
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10 flex items-center justify-between h-[86px]">

          {/* LOGO */}
          <Link href="/">
            <Image
              src="/mainlogo.png"
              alt="ValueWise"
              width={140}
              height={40}
              className="sm:h-full  w-[90%]  sm:w-full"
              priority
            />
          </Link>

          {/* DESKTOP MENU */}
          <nav className="hidden md:flex items-center gap-10 text-[15px] font-medium text-gray-300">
            
            {navLinks.map((item, i) => {
              const isActive = pathname === item.href;

              return (
                <Link
                  key={i}
                  href={item.href}
                  className={`relative group transition ${
                    isActive ? "text-white" : "hover:text-white"
                  }`}
                >
                  {item.name}

                  {/* underline */}
                  <span
                    className={`absolute left-0 -bottom-2 h-[2px] bg-[#1EA64B] transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  ></span>
                </Link>
              );
            })}
          </nav>

          {/* BUTTON */}
          <div className="hidden md:flex">
            <button className="relative cursor-pointer bg-[#1EA64B] px-6 py-2.5 rounded-lg text-sm font-medium overflow-hidden group">
              <span className="absolute inset-0 bg-[#1EA64B] blur-md opacity-40 group-hover:opacity-70 transition"></span>
              <span className="relative z-10">Invest Now →</span>
            </button>
          </div>

          {/* MOBILE MENU ICON */}
          <button
            onClick={() => setOpen(true)}
            className="md:hidden text-white text-2xl cursor-pointer"
          >
            <List size={28} />
          </button>
        </div>
      </div>

      {/* ================= MOBILE DRAWER ================= */}
      <AnimatePresence>
        {open && (
          <>
            {/* BACKDROP */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-black z-40"
            />

            {/* DRAWER */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3 }}
              className="fixed top-0 right-0 w-[80%] max-w-[320px] h-full bg-[#041A18] z-50 p-6 flex flex-col"
            >
              {/* CLOSE */}
              <div className="flex justify-between items-center mb-10">
                <span className="text-white font-semibold text-lg">
                  Menu
                </span>

                <button onClick={() => setOpen(false)} className="cursor-pointer">
                  <X size={26} className="text-white" />
                </button>
              </div>

              {/* LINKS */}
              <div className="flex flex-col gap-6 text-gray-300 text-[16px]">
                {navLinks.map((item, i) => {
                  const isActive = pathname === item.href;

                  return (
                    <Link
                      key={i}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={`transition ${
                        isActive ? "text-white" : "hover:text-white"
                      }`}
                    >
                      {item.name}
                    </Link>
                  );
                })}
              </div>

              {/* BUTTON */}
              <button className="mt-10 bg-[#1EA64B] py-3 rounded-lg text-sm font-medium cursor-pointer">
                Invest Now →
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}