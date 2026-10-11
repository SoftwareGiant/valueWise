"use client";

import { useState } from "react";
import toast from "react-hot-toast";

const MAX_RESUME_SIZE = 5 * 1024 * 1024; // 5MB

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      const result = reader.result;
      resolve(typeof result === "string" ? result.split(",")[1] : "");
    };

    reader.onerror = reject;

    reader.readAsDataURL(file);
  });
}

export default function GeneralApplication() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const resume = formData.get("resume");

    if (!(resume instanceof File) || resume.size === 0) {
      toast.error("Please attach your resume PDF.");
      return;
    }

    if (resume.type !== "application/pdf") {
      toast.error("Resume must be a PDF file.");
      return;
    }

    if (resume.size > MAX_RESUME_SIZE) {
      toast.error("Resume file must be under 5MB.");
      return;
    }

    setLoading(true);

    const payload = {
      firstName: formData.get("firstName"),
      lastName: formData.get("lastName"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      position: formData.get("position"),
      message: formData.get("message"),
      resumeFileName: resume.name,
      resumeFileBase64: await fileToBase64(resume),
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
      className="relative overflow-hidden bg-[#FAF6EA] px-6 py-20"
    >
      {/* Glow */}
      <div
        className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-[#1EA64B]/10 blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[900px]">
        {/* Heading */}
        <div className="mb-12 text-center">
          <h2 className="heading text-3xl text-[#0f1f1c] md:text-4xl">
            General <span className="text-[#1EA64B]">Application</span>
          </h2>

          <p className="mt-3 text-sm text-gray-600">
            Don’t see the right role? Share your details below, and we'll reach
            out when a suitable opportunity arises.
          </p>
        </div>

        {/* Form Card */}
        <div className="rounded-2xl border border-[#1EA64B]/20 bg-gradient-to-br from-white to-[#FAF6EA] p-8 md:p-10">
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

            <div>
              <label
                htmlFor="application-resume"
                className="mb-2 block text-sm text-gray-600"
              >
                Attach Resume PDF *
              </label>

              <input
                id="application-resume"
                name="resume"
                type="file"
                accept="application/pdf,.pdf"
                required
                className="w-full cursor-pointer rounded-lg border border-black/10 bg-transparent px-4 py-3 text-sm text-gray-600 file:mr-4 file:cursor-pointer file:rounded-md file:border-0 file:bg-[#1EA64B]/10 file:px-4 file:py-2 file:text-sm file:font-medium file:text-[#1EA64B] hover:file:bg-[#1EA64B]/20 focus:border-[#1EA64B] focus:outline-none focus:ring-1 focus:ring-[#1EA64B]"
              />

              <p className="mt-2 text-xs text-gray-500">PDF only, up to 5MB.</p>
            </div>

            <div>
              <label
                htmlFor="application-message"
                className="mb-2 block text-sm text-gray-600"
              >
                Cover Letter / Message
              </label>

              <textarea
                id="application-message"
                name="message"
                rows={5}
                placeholder="Tell us about yourself and why you'd like to join ValueWise..."
                className="w-full rounded-lg border border-black/10 bg-transparent px-4 py-3 text-sm text-[#0f1f1c] placeholder-gray-500 focus:border-[#1EA64B] focus:outline-none focus:ring-1 focus:ring-[#1EA64B]"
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
      <label htmlFor={id} className="mb-2 block text-sm text-gray-600">
        {label}
      </label>

      <input
        id={id}
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        autoComplete={autoComplete}
        className="w-full rounded-lg border border-black/10 bg-transparent px-4 py-3 text-sm text-[#0f1f1c] placeholder-gray-500 focus:border-[#1EA64B] focus:outline-none focus:ring-1 focus:ring-[#1EA64B]"
      />
    </div>
  );
}
