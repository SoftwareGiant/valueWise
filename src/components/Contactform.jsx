"use client";

import React, { useState } from "react";
import toast from "react-hot-toast";

const Contactform = () => {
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
      subject: formData.get("subject"),
      message: formData.get("message"),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (data.success) {
        toast.success(
          "Thank you for reaching out. Our team will get back to you shortly."
        );

        e.target.reset();
      } else {
        toast.error("Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to submit form.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-2xl border border-[#1EA64B]/20 bg-gradient-to-br from-[#041A18] to-[#052f26] p-8">
        <h2 className="mb-6 text-xl font-semibold text-white">
          Send Us a Message
        </h2>

      <form
        onSubmit={handleSubmit}
        className="space-y-5"
        aria-label="Contact ValueWise"
      >
        <div className="grid gap-4 md:grid-cols-2">
          <Input
            id="contact-first-name"
            name="firstName"
            label="First Name *"
            required
            autoComplete="given-name"
          />

          <Input
            id="contact-last-name"
            name="lastName"
            label="Last Name *"
            required
            autoComplete="family-name"
          />
        </div>

        <Input
          id="contact-email"
          name="email"
          label="Email Address *"
          type="email"
          required
          autoComplete="email"
        />

        <Input
          id="contact-phone"
          name="phone"
          label="Phone Number"
          type="tel"
          autoComplete="tel"
        />

        <div>
          <label
            htmlFor="contact-subject"
            className="mb-2 block text-sm text-gray-300"
          >
            Subject *
          </label>

          <select
            id="contact-subject"
            name="subject"
            required
            defaultValue=""
            className="w-full rounded-lg border border-white/10 bg-transparent px-4 py-3 text-sm text-white focus:border-[#1EA64B] focus:outline-none focus:ring-1 focus:ring-[#1EA64B]"
          >
            <option value="" className="bg-[#041A18]">
              Select a subject
            </option>

            <option value="investment-inquiry" className="bg-[#041A18]">
              Investment Inquiry
            </option>

            <option value="fund-information" className="bg-[#041A18]">
              Fund Information
            </option>

            <option value="partnership-opportunity" className="bg-[#041A18]">
              Partnership Opportunity
            </option>

            <option value="media-press" className="bg-[#041A18]">
              Media & Press
            </option>

            <option value="other" className="bg-[#041A18]">
              Other
            </option>
          </select>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="mb-2 block text-sm text-gray-300"
          >
            Message *
          </label>

          <textarea
            id="contact-message"
            name="message"
            rows={4}
            required
            placeholder="Please provide details about your inquiry..."
            className="w-full rounded-lg border border-white/10 bg-transparent px-4 py-3 text-sm text-white placeholder-gray-500 focus:border-[#1EA64B] focus:outline-none focus:ring-1 focus:ring-[#1EA64B]"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full cursor-pointer rounded-lg bg-[#1EA64B] py-3 text-sm font-medium transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Sending..." : "Send Message"}
        </button>

          <p className="text-xs text-gray-400">
            By submitting this form, you agree to our privacy policy and consent
            to be contacted by ValueWise Advisory LLP.
          </p>
        </form>
    </div>
  );
};

export default Contactform;

function Input({
  id,
  name,
  label,
  type = "text",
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
        required={required}
        autoComplete={autoComplete}
        className="w-full rounded-lg border border-white/10 bg-transparent px-4 py-3 text-sm text-white placeholder-gray-500 focus:border-[#1EA64B] focus:outline-none focus:ring-1 focus:ring-[#1EA64B]"
      />
    </div>
  );
}
