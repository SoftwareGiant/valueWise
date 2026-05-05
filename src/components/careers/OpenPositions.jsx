"use client";

import Link from "next/link";

const positions = [
  {
    title: "Equity Research Analyst",
    tags: ["Full-time", "Mumbai / Hybrid", "2-5 years experience"],
    description:
      "We're seeking a talented equity research analyst to join our investment team. The ideal candidate will have strong analytical skills, experience in fundamental analysis, and a passion for discovering undervalued opportunities in Indian equity markets.",
    responsibilities: [
      "Conduct in-depth fundamental research on companies across sectors",
      "Build financial models and perform valuation analysis",
      "Track portfolio companies and provide regular updates",
      "Support portfolio construction and risk management",
    ],
  },
  {
    title: "Dealer / Portfolio Operations",
    tags: ["Full-time", "Mumbai", "3-6 years experience"],
    description:
      "Looking for an experienced dealer to manage trade execution, portfolio operations, and regulatory compliance. Must have strong understanding of equity markets, derivatives, and fund operations.",
    responsibilities: [
      "Execute equity and derivative trades efficiently",
      "Manage portfolio accounting and reconciliation",
      "Ensure compliance with SEBI AIF regulations",
      "Coordinate with brokers, custodians, and auditors",
    ],
  },
];

export default function OpenPositions() {
  return (
    <section className="bg-[#F5F7F6] px-6 py-20">
      <div className="mx-auto max-w-[1100px]">
        <h2 className="heading mb-12 text-3xl text-[#0f1f1c] md:text-4xl">
          Open Positions
        </h2>

        <div className="space-y-8">
          {positions.map((position) => (
            <article
              key={position.title}
              className="rounded-2xl border border-[#1EA64B]/10 bg-white p-8 shadow-[0_10px_40px_rgba(0,0,0,0.05)]"
            >
              <h3 className="mb-3 text-xl font-semibold text-[#0f1f1c]">
                {position.title}
              </h3>

              <ul className="mb-4 flex flex-wrap gap-3 text-xs">
                {position.tags.map((tag) => (
                  <li
                    key={tag}
                    className={`rounded-full px-3 py-1 ${
                      tag === "Full-time"
                        ? "bg-[#1EA64B]/10 text-[#1EA64B]"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {tag}
                  </li>
                ))}
              </ul>

              <p className="mb-5 text-sm text-gray-600">{position.description}</p>

              <h4 className="mb-2 text-sm font-semibold text-[#0f1f1c]">
                Key Responsibilities
              </h4>

              <ul className="mb-6 list-disc space-y-2 pl-5 text-sm text-gray-600">
                {position.responsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <Link
                href="#general-application"
                className="inline-flex rounded-lg bg-[#1EA64B] px-5 py-2.5 text-sm font-medium text-white transition hover:opacity-90"
              >
                Apply Now
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
