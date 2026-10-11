"use client";

import Contactform from "@/components/Contactform";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { MapPin, EnvelopeSimple, Clock } from "phosphor-react";

// Office location. Using the full postal address makes Google resolve the
// building itself rather than an approximate point on the street.
// For an exact pin, swap the q= value for "<lat>,<lng>".
const MAP_EMBED_URL =
  "https://www.google.com/maps?q=The+Summit+Business+Bay,+Gundavali,+Andheri+East,+Mumbai+400093&z=16&output=embed";

export default function page() {
  return (
    <div>
      <Navbar />
      <main id="main-content">
        <section className="relative overflow-hidden bg-[#FAF6EA] px-6 pb-24 pt-28">
          <div className="absolute left-1/2 top-0 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-[#1EA64B]/10 blur-[160px]"></div>

          <div className="relative z-10 mx-auto max-w-[1100px]">
            <div className="mb-14">
              <h1 className="heading mb-4 text-4xl text-[#0f1f1c] md:text-5xl">
                Contact <span className="text-[#1EA64B]">us</span>
              </h1>

              <p className="text-sm leading-relaxed text-gray-600">
                We'd love to hear from you. Get in touch with our team for any
                inquiries about our investment strategies, fund information, or
                partnership opportunities.
              </p>
            </div>

            <div className="grid gap-10 md:grid-cols-2">
              <div className="space-y-8">
                <h2 className="text-xl font-semibold text-[#0f1f1c]">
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
                      Monday - Saturday: 8:30 AM - 6:00 PM <br />
                      Sunday: Closed
                    </>
                  }
                />

                <div className="rounded-xl border border-[#1EA64B]/20 bg-[#1EA64B]/10 p-5 text-sm text-gray-600">
                  <p className="mb-2 text-[#0f1f1c] font-medium">
                    Investment Inquiries
                  </p>
                  For detailed information about our fund, investment process,
                  or to schedule a meeting, please use the contact form.
                </div>

                <div className="mt-12 overflow-hidden rounded-2xl border border-[#1EA64B]/20">
                  <iframe
                    title="ValueWise office location on Google Maps"
                    src={MAP_EMBED_URL}
                    width="100%"
                    height="420"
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

function ContactItem({ icon, content }) {
  return (
    <div className="flex items-center gap-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#1EA64B]/10 text-[#1EA64B]">
        {icon}
      </div>

      <p className="text-sm leading-relaxed text-gray-600">{content}</p>
    </div>
  );
}
