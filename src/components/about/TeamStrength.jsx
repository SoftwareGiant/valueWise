"use client";

import { ChartLineUp, ShieldCheck, UsersThree } from "phosphor-react";

const teams = [
  {
    icon: ChartLineUp,
    members: "3 Members",
    title: "Equity Research",
  },
  {
    icon: ShieldCheck,
    members: "2 Members",
    title: "Ops & Compliance",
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
      <p className="text-[#1EA64B] text-sm tracking-[2px]">TEAM STRENGTH</p>

      <h3 className="mt-3 text-3xl font-semibold text-white">
        Dedicated Team of 7 Professionals
      </h3>

      <p className="mt-4 max-w-[700px] text-gray-400">
        Our dedicated team of 7 professionals ensure seamless operations and
        exceptional client service.
      </p>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {teams.map((team) => {
          const Icon = team.icon;

          return (
            <div
              key={team.title}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center transition hover:border-[#1EA64B]/30"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#1EA64B]/10 border border-[#1EA64B]/20">
                <Icon size={24} weight="duotone" className="text-[#1EA64B]" />
              </div>

              <h4 className="mt-4 text-white font-medium">{team.title}</h4>

              <p className="mt-1 text-sm text-gray-400">{team.members}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
