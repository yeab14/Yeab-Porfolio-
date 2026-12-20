import { projectsData } from "@/utils/data/projects-data";
import SectionHeading from "../../helper/section-heading";
import ProjectCard from "./project-card";

function Projects() {
  const systems = projectsData.filter((p) => p.id <= 3);
  const selected = projectsData.filter((p) => p.id > 3);

  return (
    <section id="systems" className="scroll-mt-28 border-t border-white/10 py-16 md:py-24">
      <SectionHeading
        index="02"
        eyebrow="Systems"
        title="Systems I have built"
        summary="The main systems from my jobs, starting with the platform I lead today."
      />
      <div className="mt-4">
        {systems.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>

      <div className="mt-10 border-t border-white/10 pt-10">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#d6b48a]">Selected projects</p>
        <div className="mt-6 grid gap-px bg-white/10 md:grid-cols-2">
          {selected.map((project) => (
            <article key={project.id} className="card-hover bg-[#090b0a] p-7 md:p-8">
              <p className="text-xs text-[#b7b0a4]">{project.client}</p>
              <h3 className="mt-3 font-serif text-2xl text-[#f4efe6] md:text-3xl">{project.name}</h3>
              <p className="mt-3 text-[#d9d3c8]">{project.summary}</p>
              <p className="mt-3 text-sm leading-relaxed text-[#b7b0a4]">{project.paragraphs[0]}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {project.tools.map((tool) => (
                  <li key={tool} className="border border-white/15 px-2.5 py-1 text-xs text-[#d9d3c8]">
                    {tool}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
