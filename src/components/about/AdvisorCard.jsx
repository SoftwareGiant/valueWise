"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function AdvisorCard({
  image,
  name,
  title,
  experience,
  description,
  index = 0,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="overflow-hidden rounded-3xl border border-[#1EA64B]/20 box-white transition duration-300 hover:-translate-y-1 hover:border-[#1EA64B]/30"
    >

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

          <p className="text-[#1EA64B] text-base font-bold tracking-[2px]">
            {title}
          </p>

          <h4 className="heading mt-2 text-[30px] md:text-[34px] text-[#0f1f1c]">
            {name}
          </h4>

          <p className="mt-2 text-base font-medium italic text-[#1EA64B]">
            {experience}
          </p>

          <div className="mt-5 h-[1px] w-16 bg-[#1EA64B]/20" />

          <p className="mt-5 text-[17px] leading-relaxed text-gray-600">
            {description}
          </p>

        </div>

      </div>

    </motion.div>
  );
}