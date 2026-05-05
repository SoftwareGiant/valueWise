"use client";

export default function FundFeatures() {
  const data = [
    {
      title: "Fund Category",
      value: "Category III Alternative Investment Fund",
    },
    {
      title: "Strategy",
      value: "Long-Short Equity Strategy",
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
      value: "Applicable if redeemed before completion of lock-in period",
    },
    {
      title: "Exit Fee (Post Lock-in)",
      value: "As specified in PPM / applicable class terms",
    },
  ];

  return (
    <section className="bg-[#F5F7F6] px-6 py-20">
      <div className="mx-auto max-w-[1100px]">
        <h2 className="heading mb-10 text-3xl text-[#0f1f1c] md:text-4xl">
          Fund Features
        </h2>

        <div className="overflow-hidden rounded-2xl border border-[#1EA64B]/20 bg-white shadow-[0_10px_40px_rgba(0,0,0,0.05)]">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-[#E8F2EE] text-left text-sm font-semibold text-[#0f1f1c]">
                <th scope="col" className="border-r border-[#1EA64B]/10 p-4">
                  Particulars
                </th>
                <th scope="col" className="p-4">
                  Details
                </th>
              </tr>
            </thead>
            <tbody>
              {data.map((item) => (
                <tr
                  key={item.title}
                  className="border-t border-[#1EA64B]/10 transition hover:bg-[#1EA64B]/5"
                >
                  <th
                    scope="row"
                    className="border-r border-[#1EA64B]/10 p-4 text-left font-normal text-gray-700"
                  >
                    {item.title}
                  </th>

                  <td className="p-4 text-[#0f1f1c]">{item.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
