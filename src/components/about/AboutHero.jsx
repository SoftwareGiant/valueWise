"use client";

export default function AboutHero() {
  return (
    <section className="pt-28 pb-20 px-6 bg-[#041A18]">
      
      <div className="max-w-[1100px] mx-auto grid  gap-12 items-center">

        {/* LEFT CONTENT */}
        <div>

          <h1 className="heading text-4xl md:text-5xl leading-tight text-white">
            About{" "}
            <span className="text-[#1EA64B]">
              ValueWise Advisory LLP
            </span>
          </h1>

          <div className="w-12 h-[3px] bg-[#1EA64B] mt-4"></div>

          <div className="body-text mt-6 space-y-4 text-gray-300 leading-relaxed">

            <p>
              ValueWise Advisory LLP is a young investment boutique fund with a clear focus on Indian equity markets. The firm has been established with the objective of delivering superior risk-adjusted investment returns through a disciplined, research-driven approach.
            </p>

            <p>
              We bring deep institutional experience and strong leadership with a proven track record across multiple market cycles. Our investment philosophy is rooted in long-term wealth creation through fundamental analysis, prudent risk management, and a strong understanding of India’s evolving economic landscape.
            </p>

            <p>
              We invest with a clear India-first approach, driven by our conviction in India’s long-term growth potential arising from structural reforms, an upwardly mobile and aspiring middle class, the push towards Atmanirbhar Bharat, and sustained capital expenditure. Our strategies are designed to balance risk and reward, deliver consistent compounding and outperformance over the medium to long term.
            </p>

            <p>
              ValueWise Advisory LLP acts as the Investment Manager to Value Wise Investment Trust, a SEBI-registered Category III Alternative Investment Fund.
            </p>

          </div>

        </div>

   

      </div>

    </section>
  );
}