"use client";

import { motion } from "framer-motion";
import { MagnifyingGlass, ShieldCheck, UsersThree } from "phosphor-react";

const teams = [
  {
    icon: MagnifyingGlass,
    members: "5 Members",
    title: "Equity Research",
  },
  {
    icon: ShieldCheck,
    members: "2 Members",
    title: "Operations and Compliance",
  },
  {
    icon: UsersThree,
    members: "2 Members",
    title: "Client Servicing",
  },
];

export default function TeamStrength() {
  return (
    <div className="mt-20 overflow-hidden rounded-3xl border border-[#1EA64B]/20 bg-gradient-to-r from-[#052824] to-[#041A18] p-8 md:p-10">

      <h3 className="mt-3 text-3xl font-semibold text-white">
        Dedicated team of professionals
      </h3>

      

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {teams.map((team, index) => {
          const Icon = team.icon;

          return (
            <motion.div
              key={team.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center transition duration-300 hover:-translate-y-1 hover:border-[#1EA64B]/30"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#1EA64B]/10 border border-[#1EA64B]/20">
                <Icon size={24} weight="duotone" className="text-[#1EA64B]" />
              </div>

              <h4 className="mt-4 text-white font-medium">{team.title}</h4>

              <p className="mt-1 text-sm text-gray-400">{team.members}</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
