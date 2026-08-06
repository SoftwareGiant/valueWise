// "use client";

// import { ChartBar, TrendUp, Users } from "phosphor-react";

// const stats = [
//   {
//     icon: <ChartBar size={26} weight="duotone" className="text-[#1EA64B]" />,
//     value: "₹100 Cr+",
//     label: "Assets Under Management",
//   },
//   {
//     icon: <TrendUp size={26} weight="duotone" className="text-[#1EA64B]" />,
//     value: "30±5",
//     label: "High-Conviction Stocks",
//   },
//   {
//     icon: <Users size={26} weight="duotone" className="text-[#1EA64B]" />,
//     value: "20+ Years",
//     label: "Combined Team Experience",
//   },
// ];

// export default function Stats() {
//   return (
//     <section className="relative z-20 -mb-40 -mt-16 bg-[#000103] px-6 pb-10 sm:bg-transparent sm:pb-20">
//       <div className="mx-auto max-w-[1100px]">
//         <div className="rounded-2xl border border-[#1EA64B]/20 bg-gradient-to-r from-[#041A18] to-[#052f26] px-8 py-8 shadow-[0_20px_60px_rgba(0,0,0,0.6)] backdrop-blur-xl">
//           <h2 className="sr-only">Fund highlights</h2>

//           <ul className="grid md:grid-cols-3">
//             {stats.map((stat, index) => (
//               <li
//                 key={stat.label}
//                 className={`flex items-center gap-4 px-4 ${
//                   index < stats.length - 1 ? "md:border-r md:border-white/10" : ""
//                 }`}
//               >
//                 <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1EA64B]/10">
//                   {stat.icon}
//                 </div>

//                 <div>
//                   <p className="text-[26px] font-semibold text-white">{stat.value}</p>
//                   <p className="text-sm text-gray-400">{stat.label}</p>
//                 </div>
//               </li>
//             ))}
//           </ul>
//         </div>
//       </div>
//     </section>
//   );
// }



"use client";

import { motion } from "framer-motion";
import { ChartBar, Clock, Target } from "phosphor-react";

const stats = [
    {
    icon: <Clock size={24} weight="duotone" className="text-[#1EA64B]" aria-hidden="true" />,
    value: "20+ Years",
    label: "of deep institutional market experience across multiple cycles",
  },
  {
    icon: <ChartBar size={24} weight="duotone" className="text-[#1EA64B]" aria-hidden="true" />,
    value: "$1Bn+ ",
    label: "Assets managed by Leadership",
  },
  {
    icon: <Target size={24} weight="duotone" className="text-[#1EA64B]" aria-hidden="true" />,
    value: "30±5",
    label: "High Conviction Portfolio holdings",
  },

];

export default function Stats() {
  return (
    <section className="relative -mb-40 -mt-16 bg-[#000103] px-6 pb-10 sm:bg-transparent sm:pb-20">
      <div className="mx-auto max-w-[1100px]">
        
        <div className="rounded-2xl border border-[#1EA64B]/20 bg-gradient-to-r from-[#041A18] to-[#052f26] p-6 sm:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.6)] backdrop-blur-xl">

          <ul className="flex flex-col divide-y divide-white/10 md:grid md:grid-cols-3 md:divide-y-0">
            
            {stats.map((stat, index) => (
              <motion.li
                key={stat.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`flex items-center gap-4 py-5 md:py-2 md:px-4 ${
                  index < stats.length - 1
                    ? "md:border-r md:border-white/10"
                    : ""
                }`}
              >
                {/* ICON */}
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-[#1EA64B]/10">
                  {stat.icon}
                </div>

                {/* TEXT */}
                <div>
                  <p className="text-xl sm:text-2xl font-semibold text-white leading-tight">
                    {stat.value}
                  </p>
                  <p className="text-xs sm:text-sm text-gray-400 leading-snug">
                    {stat.label}
                  </p>
                </div>
              </motion.li>
            ))}

          </ul>

        </div>
      </div>
    </section>
  );
}