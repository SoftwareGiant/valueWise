"use client";

export default function GeneralApplication() {
  return (
    <section
      id="general-application"
      className="relative overflow-hidden bg-[#041A18] px-6 py-20"
    >
      <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-[#1EA64B]/10 blur-[140px]"></div>

      <div className="relative z-10 mx-auto max-w-[900px]">
        <div className="mb-12 text-center">
          <h2 className="heading text-3xl text-white md:text-4xl">
            General <span className="text-[#1EA64B]">Application</span>
          </h2>

          <p className="mt-3 text-sm text-gray-300">
            Don't see the right position? Send us your resume and we'll keep you
            in mind for future opportunities.
          </p>
        </div>

        <div className="rounded-2xl border border-[#1EA64B]/20 bg-gradient-to-br from-[#041A18] to-[#052f26] p-8 md:p-10">
          <form className="space-y-6" aria-label="General job application">
            <div className="grid gap-5 md:grid-cols-2">
              <Input
                id="application-first-name"
                name="firstName"
                label="First Name *"
                required
                autoComplete="given-name"
              />
              <Input
                id="application-last-name"
                name="lastName"
                label="Last Name *"
                required
                autoComplete="family-name"
              />
            </div>

            <Input
              id="application-email"
              name="email"
              label="Email Address *"
              type="email"
              required
              autoComplete="email"
            />

            <Input
              id="application-phone"
              name="phone"
              label="Phone Number *"
              type="tel"
              required
              autoComplete="tel"
            />

            <Input
              id="application-position"
              name="position"
              label="Position of Interest"
              placeholder="e.g. Equity Research Analyst"
              autoComplete="organization-title"
            />

            <div>
              <label
                htmlFor="application-message"
                className="mb-2 block text-sm text-gray-300"
              >
                Cover Letter / Message
              </label>

              <textarea
                id="application-message"
                name="message"
                rows={5}
                placeholder="Tell us about yourself and why you'd like to join ValueWise..."
                className="w-full rounded-lg border border-white/10 bg-transparent px-4 py-3 text-sm text-white placeholder-gray-500 focus:border-[#1EA64B] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="application-resume"
                className="mb-2 block text-sm text-gray-300"
              >
                Resume / CV
              </label>

              <input
                id="application-resume"
                name="resume"
                type="file"
                className="w-full cursor-pointer text-sm text-gray-300 file:mr-4 file:rounded-lg file:border-0 file:bg-[#1EA64B] file:px-4 file:py-2 file:text-white"
              />
            </div>

            <button
              type="submit"
              className="mt-4 w-full rounded-lg bg-[#1EA64B] py-3 text-sm font-medium transition hover:opacity-90"
            >
              Submit Application
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function Input({
  id,
  name,
  label,
  type = "text",
  placeholder = "",
  required = false,
  autoComplete,
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm text-gray-300">
        {label}
      </label>

      <input
        id={id}
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        autoComplete={autoComplete}
        className="w-full rounded-lg border border-white/10 bg-transparent px-4 py-3 text-sm text-white placeholder-gray-500 focus:border-[#1EA64B] focus:outline-none"
      />
    </div>
  );
}
