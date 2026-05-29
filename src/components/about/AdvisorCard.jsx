"use client";

import Image from "next/image";

export default function AdvisorCard({
  image,
  name,
  title,
  experience,
  description,
}) {
  return (
    <div className="overflow-hidden rounded-3xl border border-[#1EA64B]/20 bg-gradient-to-br from-[#052824] to-[#041A18]">

      <div className="grid md:grid-cols-[240px_1fr]">

        {/* IMAGE */}
        <div className="relative min-h-[320px] bg-white/5">
          <Image
            src={image}
            alt={name}
             fill
    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 400px"
            priority
            className="object-contain xl:object-cover "
          />
        </div>

        {/* CONTENT */}
        <div className="p-7 md:p-8">

          <p className="text-[#1EA64B] text-sm">
            {title}
          </p>

          <h4 className="mt-2 text-2xl font-semibold text-white">
            {name}
          </h4>

          <p className="mt-2 text-sm font-medium text-[#1EA64B]">
            {experience}
          </p>

          <div className="mt-5 h-[1px] w-16 bg-[#1EA64B]/20" />

          <p className="mt-5 text-sm leading-relaxed text-gray-400">
            {description}
          </p>

        </div>

      </div>

    </div>
  );
}