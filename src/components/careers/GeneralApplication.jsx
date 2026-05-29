"use client";

import { useState } from "react";
import toast from "react-hot-toast";

export default function GeneralApplication() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    const formData = new FormData(e.target);

    const payload = {
      firstName: formData.get("firstName"),
      lastName: formData.get("lastName"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      position: formData.get("position"),
      message: formData.get("message"),
      resumeUrl: formData.get("resumeLink"),
    };

    try {
      const response = await fetch("/api/career-application", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (data.success) {
        toast.success("Application received. We'll be in touch soon.");

        e.target.reset();
      } else {
        toast.error("Failed to submit application. Please try again.");
      }
    } catch (error) {
      console.error(error);

      toast.error(
        "Something went wrong while submitting your application. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="general-application"
      className="relative overflow-hidden bg-[#041A18] px-6 py-20"
    >
      {/* Glow */}
      <div
        className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-[#1EA64B]/10 blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[900px]">
        {/* Heading */}
        <div className="mb-12 text-center">
          <h2 className="heading text-3xl text-white md:text-4xl">
            General <span className="text-[#1EA64B]">Application</span>
          </h2>

          <p className="mt-3 text-sm text-gray-300">
            Don't see the right position? Share your details and resume link,
            and we'll keep you in mind for future opportunities.
          </p>
        </div>

        {/* Form Card */}
        <div className="rounded-2xl border border-[#1EA64B]/20 bg-gradient-to-br from-[#041A18] to-[#052f26] p-8 md:p-10">
          <form
            onSubmit={handleSubmit}
            className="space-y-6"
            aria-label="General job application"
          >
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

            <Input
              id="application-resume-link"
              name="resumeLink"
              label="Resume Drive Link *"
              type="url"
              required
              placeholder="https://drive.google.com/..."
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
                className="w-full rounded-lg border border-white/10 bg-transparent px-4 py-3 text-sm text-white placeholder-gray-500 focus:border-[#1EA64B] focus:outline-none focus:ring-1 focus:ring-[#1EA64B]"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-4 w-full cursor-pointer rounded-lg bg-[#1EA64B] py-3 text-sm font-medium transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Submitting..." : "Submit Application"}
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
        className="w-full rounded-lg border border-white/10 bg-transparent px-4 py-3 text-sm text-white placeholder-gray-500 focus:border-[#1EA64B] focus:outline-none focus:ring-1 focus:ring-[#1EA64B]"
      />
    </div>
  );
}
