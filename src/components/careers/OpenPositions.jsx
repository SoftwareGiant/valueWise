"use client";

export default function OpenPositions() {
  return (
    <section className="bg-[#F5F7F6] py-20 px-6">

      <div className="max-w-[1100px] mx-auto">

        {/* 🔥 HEADING */}
        <h2 className="heading text-3xl md:text-4xl text-[#0f1f1c] mb-12">
          Open Positions
        </h2>

        <div className="space-y-8">

          {/* ================= CARD 1 ================= */}
          <div className="bg-white rounded-2xl border border-[#1EA64B]/10 shadow-[0_10px_40px_rgba(0,0,0,0.05)] p-8">

            <h3 className="text-xl font-semibold text-[#0f1f1c] mb-3">
              Equity Research Analyst
            </h3>

            {/* TAGS */}
            <div className="flex flex-wrap gap-3 mb-4 text-xs">
              <span className="px-3 py-1 rounded-full bg-[#1EA64B]/10 text-[#1EA64B]">
                Full-time
              </span>
              <span className="px-3 py-1 rounded-full bg-gray-100 text-gray-600">
                Mumbai / Hybrid
              </span>
              <span className="px-3 py-1 rounded-full bg-gray-100 text-gray-600">
                2-5 years experience
              </span>
            </div>

            <p className="text-gray-600 text-sm mb-5">
              We're seeking a talented equity research analyst to join our investment team.
              The ideal candidate will have strong analytical skills, experience in fundamental analysis,
              and a passion for discovering undervalued opportunities in Indian equity markets.
            </p>

            {/* RESPONSIBILITIES */}
            <h4 className="text-sm font-semibold text-[#0f1f1c] mb-2">
              Key Responsibilities:
            </h4>

            <ul className="text-gray-600 text-sm space-y-2 mb-6">
              <li>• Conduct in-depth fundamental research on companies across sectors</li>
              <li>• Build financial models and perform valuation analysis</li>
              <li>• Track portfolio companies and provide regular updates</li>
              <li>• Support portfolio construction and risk management</li>
            </ul>

            <button className="bg-[#1EA64B] text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:opacity-90 transition cursor-pointer">
              Apply Now
            </button>

          </div>

          {/* ================= CARD 2 ================= */}
          <div className="bg-white rounded-2xl border border-[#1EA64B]/10 shadow-[0_10px_40px_rgba(0,0,0,0.05)] p-8">

            <h3 className="text-xl font-semibold text-[#0f1f1c] mb-3">
              Dealer / Portfolio Operations
            </h3>

            {/* TAGS */}
            <div className="flex flex-wrap gap-3 mb-4 text-xs">
              <span className="px-3 py-1 rounded-full bg-[#1EA64B]/10 text-[#1EA64B]">
                Full-time
              </span>
              <span className="px-3 py-1 rounded-full bg-gray-100 text-gray-600">
                Mumbai
              </span>
              <span className="px-3 py-1 rounded-full bg-gray-100 text-gray-600">
                3-6 years experience
              </span>
            </div>

            <p className="text-gray-600 text-sm mb-5">
              Looking for an experienced dealer to manage trade execution, portfolio operations,
              and regulatory compliance. Must have strong understanding of equity markets,
              derivatives, and fund operations.
            </p>

            {/* RESPONSIBILITIES */}
            <h4 className="text-sm font-semibold text-[#0f1f1c] mb-2">
              Key Responsibilities:
            </h4>

            <ul className="text-gray-600 text-sm space-y-2 mb-6">
              <li>• Execute equity and derivative trades efficiently</li>
              <li>• Manage portfolio accounting and reconciliation</li>
              <li>• Ensure compliance with SEBI AIF regulations</li>
              <li>• Coordinate with brokers, custodians, and auditors</li>
            </ul>

            <button className="bg-[#1EA64B] text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:opacity-90 transition cursor-pointer">
              Apply Now
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}