"use client";

export default function GeneralApplication() {
  return (
    <section className="bg-[#041A18] py-20 px-6 relative overflow-hidden">

      {/* 🔥 GLOBAL GLOW */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-[#1EA64B]/10 blur-[140px] rounded-full"></div>

      <div className="relative z-10 max-w-[900px] mx-auto">

        {/* 🔥 HEADING */}
        <div className="text-center mb-12">
          <h2 className="heading text-3xl md:text-4xl text-white">
            General <span className="text-[#1EA64B]">Application</span>
          </h2>

          <p className="text-gray-300 text-sm mt-3">
            Don't see the right position? Send us your resume and we'll keep you in mind for future opportunities.
          </p>
        </div>

        {/* 🔥 FORM CARD */}
        <div className="rounded-2xl border border-[#1EA64B]/20 bg-gradient-to-br from-[#041A18] to-[#052f26] p-8 md:p-10">

          <form className="space-y-6">

            {/* NAME */}
            <div className="grid md:grid-cols-2 gap-5">
              <Input label="First Name *" />
              <Input label="Last Name *" />
            </div>

            {/* EMAIL */}
            <Input label="Email Address *" type="email" />

            {/* PHONE */}
            <Input label="Phone Number *" />

            {/* POSITION */}
            <Input label="Position of Interest" placeholder="e.g. Equity Research Analyst" />

            {/* MESSAGE */}
            <div>
              <label className="block text-sm text-gray-300 mb-2">
                Cover Letter / Message
              </label>

              <textarea
                rows={5}
                placeholder="Tell us about yourself and why you'd like to join ValueWise..."
                className="w-full bg-transparent border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#1EA64B]"
              />
            </div>

            {/* FILE */}
            <div>
              <label className="block text-sm text-gray-300 mb-2">
                Resume / CV
              </label>

              <input
                type="file"
                className="w-full text-sm text-gray-300 file:bg-[#1EA64B] file:text-white file:border-0 file:px-4 file:py-2 file:rounded-lg file:mr-4 cursor-pointer"
              />
            </div>

            {/* BUTTON */}
            <button className="w-full bg-[#1EA64B] py-3 rounded-lg text-sm font-medium mt-4 hover:opacity-90 transition cursor-pointer ">
              Submit Application
            </button>

          </form>
        </div>

      </div>
    </section>
  );
}


/* 🔥 INPUT COMPONENT */
function Input({ label, type = "text", placeholder = "" }) {
  return (
    <div>
      <label className="block text-sm text-gray-300 mb-2">
        {label}
      </label>

      <input
        type={type}
        placeholder={placeholder}
        className="w-full bg-transparent border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#1EA64B]"
      />
    </div>
  );
}