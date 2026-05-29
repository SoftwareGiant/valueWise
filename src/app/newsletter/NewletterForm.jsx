"use client";

import React, { useState } from "react";
import { toast } from "react-hot-toast";

const NewletterForm = () => {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    const formData = new FormData(e.target);

    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
    };

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (data.success) {
        toast.success(
          "Thank you for subscribing to our newsletter."
        );

        e.target.reset();
      } else {
        toast.error("Subscription failed. Please try again.");
      }
    } catch (error) {
      console.error(error);

      toast.error(
        "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4"
      aria-label="Newsletter signup"
    >
      <div>
        <label
          htmlFor="newsletter-name"
          className="mb-2 block text-sm text-gray-300"
        >
          Full Name
        </label>

        <input
          id="newsletter-name"
          name="name"
          type="text"
          required
          autoComplete="name"
          className="w-full rounded-lg border border-white/10 bg-transparent px-4 py-3 text-sm text-white focus:border-[#1EA64B] focus:outline-none focus:ring-2 focus:ring-[#1EA64B]"
        />
      </div>

      <div>
        <label
          htmlFor="newsletter-email"
          className="mb-2 block text-sm text-gray-300"
        >
          Email Address
        </label>

        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className="w-full rounded-lg border border-white/10 bg-transparent px-4 py-3 text-sm text-white focus:border-[#1EA64B] focus:outline-none focus:ring-2 focus:ring-[#1EA64B]"
        />
      </div>

      <div>
        <label
          htmlFor="newsletter-phone"
          className="mb-2 block text-sm text-gray-300"
        >
          Phone Number
        </label>

        <input
          id="newsletter-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          className="w-full rounded-lg border border-white/10 bg-transparent px-4 py-3 text-sm text-white focus:border-[#1EA64B] focus:outline-none focus:ring-2 focus:ring-[#1EA64B]"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="mt-2 w-full cursor-pointer rounded-lg bg-[#1EA64B] py-3 text-sm font-medium transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Subscribing..." : "Subscribe to Newsletter"}
      </button>
    </form>
  );
};

export default NewletterForm;