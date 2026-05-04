"use client";

export default function FundFeatures() {
  const data = [
    {
      title: "Fund Category",
      value: "Category III Alternative Investment Fund",
    },
    {
      title: "Strategy",
      value: "Long – Short Equity Strategy",
    },
    {
      title: "Structure",
      value: "Open Ended",
    },
    {
      title: "Minimum Investment",
      value: "₹1 Crore (as per SEBI AIF Regulations)",
    },
    {
      title: "Lock-in Period",
      value: "1 Year from date of allotment",
    },
    {
      title: "Exit Load",
      value:
        "Applicable if redeemed before completion of lock-in period",
    },
    {
      title: "Exit Fee (Post Lock-in)",
      value:
        "As specified in PPM / applicable class terms",
    },
  ];

  return (
    <section className="bg-[#F5F7F6] py-20 px-6">

      <div className="max-w-[1100px] mx-auto">

        {/* 🔥 HEADING */}
        <h2 className="heading text-3xl md:text-4xl text-[#0f1f1c] mb-10">
          Fund Features
        </h2>

        {/* 🔥 TABLE CARD */}
        <div className="overflow-hidden rounded-2xl border border-[#1EA64B]/20 bg-white shadow-[0_10px_40px_rgba(0,0,0,0.05)]">

          {/* HEADER */}
          <div className="grid grid-cols-2 bg-[#E8F2EE] text-sm font-semibold text-[#0f1f1c]">
            <div className="p-4 border-r border-[#1EA64B]/10">
              Particulars
            </div>
            <div className="p-4">
              Details
            </div>
          </div>

          {/* ROWS */}
          {data.map((item, i) => (
            <div
              key={i}
              className="grid grid-cols-2 border-t border-[#1EA64B]/10 hover:bg-[#1EA64B]/5 transition"
            >
              <div className="p-4 text-gray-700 border-r border-[#1EA64B]/10">
                {item.title}
              </div>

              <div className="p-4 text-[#0f1f1c]">
                {item.value}
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}