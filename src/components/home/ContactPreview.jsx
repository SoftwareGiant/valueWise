"use client";
import { EnvelopeSimple, Phone, MapPin } from "phosphor-react";
import Link from "next/link";
import Contactform from "../Contactform";

export default function ContactPreview() {
  return (
    <section className="relative bg-[#F5F7F6] py-24 px-6 pb-48 overflow-hidden">

      {/* 🔥 subtle glow */}
      <div className="absolute right-0 top-0 w-[400px] h-[400px] bg-[#1EA64B]/10 blur-[120px] rounded-full" aria-hidden="true"></div>

      <div className="relative z-10 max-w-[1100px]  mx-auto grid md:grid-cols-2 gap-14 items-center">

        {/* ================= LEFT ================= */}
        <div>

          <p className="text-[#1EA64B] text-sm tracking-[2px] mb-3">
            CONTACT US
          </p>

          <h2 className="heading text-[40px] md:text-[52px] text-[#041A18] leading-[1.1] mb-4">
            Let’s Connect and <br />
            <span className="text-[#1EA64B]">Grow Together</span>
          </h2>

          {/* underline */}
          <div className="w-14 h-[2px] bg-[#1EA64B] mb-6" aria-hidden="true"></div>

          <p className="text-gray-600 text-[15px] mb-8 max-w-[520px] leading-relaxed">
            Have questions about our investment strategies or want to explore
            opportunities? Our team is here to assist you.
          </p>

          {/* CONTACT INFO */}
          <div className="space-y-4 mb-10 text-sm text-gray-700">

            <div className="flex items-center gap-3">
              <MapPin size={18} className="text-[#1EA64B]" aria-hidden="true" />
              Mumbai, Maharashtra, India
            </div>

            <div className="flex items-center gap-3">
              <EnvelopeSimple size={18} className="text-[#1EA64B]" aria-hidden="true" />
              info@valuewise.in
            </div>

            <div className="flex items-center gap-3">
              <Phone size={18} className="text-[#1EA64B]" aria-hidden="true" />
              +91 98765 43210
            </div>

          </div>

          {/* BUTTON */}
          <Link 
            href="/contact" 
            className="inline-block bg-[#1EA64B] cursor-pointer text-white px-7 py-3 rounded-lg text-sm font-medium shadow-md hover:shadow-lg hover:opacity-90 transition focus:outline-none focus:ring-2 focus:ring-[#1EA64B] focus:ring-offset-2 focus:ring-offset-[#F5F7F6]"
          >
            Contact Page →
          </Link>

        </div>

        {/* ================= RIGHT ================= */}
        <div className="relative">

          {/* 🔥 gradient border wrapper */}
          <div className="rounded-3xl p-[1px] bg-gradient-to-br from-[#1EA64B]/40 to-transparent">

      
              <Contactform />


          </div>

        </div>

      </div>
    </section>
  );
}