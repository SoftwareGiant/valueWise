"use client";

import Contactform from "@/components/Contactform";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { MapPin, EnvelopeSimple, Phone, Clock } from "phosphor-react";

export default function page() {
  return (
    <div>
      <Navbar />
      <main id="main-content">
        <section className="relative overflow-hidden bg-[#041A18] px-6 pb-24 pt-28">
          <div className="absolute left-1/2 top-0 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-[#1EA64B]/10 blur-[160px]"></div>

          <div className="relative z-10 mx-auto max-w-[1100px]">
            <div className="mb-14 max-w-[700px]">
              <h1 className="heading mb-4 text-4xl text-white md:text-5xl">
                Contact <span className="text-[#1EA64B]">Us</span>
              </h1>

              <p className="text-sm leading-relaxed text-gray-300">
                We'd love to hear from you. Get in touch with our team for any
                inquiries about our investment strategies, fund information, or
                partnership opportunities.
              </p>
            </div>

            <div className="grid gap-10 md:grid-cols-2">
              <div className="space-y-8">
                <h2 className="text-xl font-semibold text-white">
                  Get In Touch
                </h2>

                <ContactItem
                  icon={<MapPin size={20} aria-hidden="true" />}
                  title="Office Address"
                  content={
                    <>
                      Unit 1221, The Summit Business Bay,
                      <br />
                      Gundavali, Andheri East,
                      <br />
                      Mumbai - 400093, India
                    </>
                  }
                />

                <ContactItem
                  icon={<EnvelopeSimple size={20} aria-hidden="true" />}
                  title="Email"
                  content={
                    <>
                      investor_relations@valuewisecapital.com <br />
                      Operations@valuewisecapital.com
                    </>
                  }
                />
                {/* 
                <ContactItem
                  icon={<Phone size={20} aria-hidden="true" />}
                  title="Phone"
                  content={
                    <>
                      +91 98765 43210 <br />
                      Monday to Friday, 9:30 AM - 6:00 PM IST
                    </>
                  }
                /> */}

                <ContactItem
                  icon={<Clock size={20} aria-hidden="true" />}
                  title="Business Hours"
                  content={
                    <>
                      Monday - Friday: 8:30 AM - 6:00 PM <br />
                      Saturday - Sunday: Closed
                    </>
                  }
                />

                <div className="rounded-xl border border-[#1EA64B]/20 bg-[#1EA64B]/10 p-5 text-sm text-gray-300">
                  <p className="mb-2 text-white font-medium">
                    Investment Inquiries
                  </p>
                  For detailed information about our fund, investment process,
                  or to schedule a meeting, please use the contact form or reach
                  out directly via email or phone.
                </div>

                <div className="mt-12 overflow-hidden rounded-2xl border border-[#1EA64B]/20">
                  <iframe
                    title="ValueWise office location on Google Maps"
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

              <div>
                <Contactform />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

function ContactItem({ icon, title, content }) {
  return (
    <div className="flex items-start gap-4">
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1EA64B]/10 text-[#1EA64B]">
        {icon}
      </div>

      <div>
        <p className="mb-1 font-medium text-white">{title}</p>
        <p className="text-sm leading-relaxed text-gray-300">{content}</p>
      </div>
    </div>
  );
}
