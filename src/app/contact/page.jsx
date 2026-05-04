"use client";

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { MapPin, EnvelopeSimple, Phone, Clock } from "phosphor-react";

export default function page() {
  return (
    <div>
      <Navbar />
      <section className="bg-[#041A18] pt-28 pb-24 px-6 relative overflow-hidden">
        {/* 🔥 GLOBAL GLOW */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#1EA64B]/10 blur-[160px] rounded-full"></div>

        <div className="relative z-10 max-w-[1100px] mx-auto">
          {/* ================= HERO ================= */}
          <div className="max-w-[700px] mb-14">
            <h1 className="heading text-4xl md:text-5xl text-white mb-4">
              Contact <span className="text-[#1EA64B]">Us</span>
            </h1>

            <p className="text-gray-300 text-sm leading-relaxed">
              We'd love to hear from you. Get in touch with our team for any
              inquiries about our investment strategies, fund information, or
              partnership opportunities.
            </p>
          </div>

          {/* ================= GRID ================= */}
          <div className="grid md:grid-cols-2 gap-10">
            {/* ================= LEFT ================= */}
            <div className="space-y-8">
              <h2 className="text-white text-xl font-semibold">Get In Touch</h2>

              {/* ITEM */}
              <ContactItem
                icon={<MapPin size={20} />}
                title="Office Address"
                content={
                  <>
                    ValueWise Advisory LLP <br />
                    Mumbai, Maharashtra <br />
                    India
                  </>
                }
              />

              <ContactItem
                icon={<EnvelopeSimple size={20} />}
                title="Email"
                content={
                  <>
                    info@valuewise.in <br />
                    invest@valuewise.in
                  </>
                }
              />

              <ContactItem
                icon={<Phone size={20} />}
                title="Phone"
                content={
                  <>
                    +91 98765 43210 <br />
                    Monday to Friday, 9:30 AM - 6:00 PM IST
                  </>
                }
              />

              <ContactItem
                icon={<Clock size={20} />}
                title="Business Hours"
                content={
                  <>
                    Monday - Friday: 9:30 AM - 6:00 PM <br />
                    Saturday - Sunday: Closed
                  </>
                }
              />

              {/* INFO BOX */}
              <div className="bg-[#1EA64B]/10 border border-[#1EA64B]/20 rounded-xl p-5 text-sm text-gray-300">
                <p className="text-white font-medium mb-2">
                  Investment Inquiries
                </p>
                For detailed information about our fund, investment process, or
                to schedule a meeting, please use the contact form or reach out
                directly via email or phone.
              </div>

              <div className="mt-12 rounded-2xl overflow-hidden border border-[#1EA64B]/20">
                <iframe
                  src="https://www.google.com/maps?q=19.052962,72.897631&z=15&output=embed"
                  width="100%"
                  height="350"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>

            {/* ================= RIGHT (FORM) ================= */}
            <div>
              <div className="rounded-2xl border border-[#1EA64B]/20 bg-gradient-to-br from-[#041A18] to-[#052f26] p-8">
                <h2 className="text-white text-xl font-semibold mb-6">
                  Send Us a Message
                </h2>

                <form className="space-y-5">
                  <div className="grid md:grid-cols-2 gap-4">
                    <Input label="First Name *" />
                    <Input label="Last Name *" />
                  </div>

                  <Input label="Email Address *" type="email" />
                  <Input label="Phone Number" />

                  {/* SUBJECT */}
                  <div>
                    <label className="block text-sm text-gray-300 mb-2">
                      Subject *
                    </label>

                    <select className="w-full bg-transparent border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-[#1EA64B]">
                      <option className="bg-[#041A18]">Select a subject</option>
                      <option className="bg-[#041A18]">
                        Investment Inquiry
                      </option>
                      <option className="bg-[#041A18]">Fund Information</option>
                      <option className="bg-[#041A18]">
                        Partnership Opportunity
                      </option>
                      <option className="bg-[#041A18]">Media & Press</option>
                      <option className="bg-[#041A18]">Other</option>
                    </select>
                  </div>

                  {/* MESSAGE */}
                  <div>
                    <label className="block text-sm text-gray-300 mb-2">
                      Message *
                    </label>

                    <textarea
                      rows={5}
                      placeholder="Please provide details about your inquiry..."
                      className="w-full bg-transparent border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#1EA64B]"
                    />
                  </div>

                  <button className="w-full bg-[#1EA64B] py-3 rounded-lg text-sm font-medium hover:opacity-90 transition cursor-pointer">
                    Send Message
                  </button>

                  <p className="text-xs text-gray-400">
                    By submitting this form, you agree to our privacy policy and
                    consent to be contacted by ValueWise Advisory LLP.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}

/* 🔥 REUSABLE INPUT */
function Input({ label, type = "text" }) {
  return (
    <div>
      <label className="block text-sm text-gray-300 mb-2">{label}</label>

      <input
        type={type}
        className="w-full bg-transparent border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#1EA64B]"
      />
    </div>
  );
}

/* 🔥 CONTACT ITEM */
function ContactItem({ icon, title, content }) {
  return (
    <div className="flex gap-4 items-start">
      <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#1EA64B]/10 text-[#1EA64B]">
        {icon}
      </div>

      <div>
        <p className="text-white font-medium mb-1">{title}</p>
        <p className="text-gray-300 text-sm leading-relaxed">{content}</p>
      </div>
    </div>
  );
}
