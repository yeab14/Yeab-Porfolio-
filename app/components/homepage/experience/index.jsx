import { experiences } from "@/utils/data/experience";
import SectionHeading from "../../helper/section-heading";
import ExperienceCard from "./ExperienceCard";

function Experience() {
  return (
    <section id="experience" className="scroll-mt-28 border-t border-white/10 py-16 md:py-24">
      <SectionHeading
        index="01"
        eyebrow="Experience"
        title="Where I have worked"
        summary="Nearly three years of professional experience, from Node.js and Spring Boot services to leading a 16-service platform."
      />
      <div className="mt-12">
        {experiences.map((experience, index) => (
          <ExperienceCard key={experience.id} experience={experience} last={index === experiences.length - 1} />
        ))}
      </div>
    </section>
  );
}

export default Experience;
