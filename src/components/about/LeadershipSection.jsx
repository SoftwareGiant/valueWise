import LeadershipHero from "./LeadershipHero.jsx";
import StrategicAdvisors from "./StrategicAdvisors.jsx";
import TeamStrength from "./TeamStrength.jsx";

export default function LeadershipSection() {
  return (
    <section className="bg-[#041A18] py-24 px-6 overflow-hidden">
      <div className="max-w-[1200px] mx-auto">
        <div className="mb-16">
         

          <h2 className="heading text-[38px] md:text-[56px] text-[#1EA64B] leading-[1.1]">
            OUR LEADERSHIP
          </h2>
        </div>

        <LeadershipHero />

        <StrategicAdvisors />

        <TeamStrength />
      </div>
    </section>
  );
}
