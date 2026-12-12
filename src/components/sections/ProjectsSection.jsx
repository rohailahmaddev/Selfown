import { projects } from "../../data/projects";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import { ProjectCard } from "./ProjectCard";

export const ProjectsSection = ({ showHeading = true }) => (
  <section className={`container flex items-center justify-center pb-25 ${showHeading ? "pt-25" : "pt-10"}`}>
    <div className="w-[90%] flex flex-col items-center gap-12">
      {showHeading && (
        <SectionHeading btn_text="WORK" heading="Selected Projects" para="Real projects with their current status shown honestly: what is built, and what is still in progress." />
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
        {projects.map((p, i) => <Reveal key={p.slug} delay={i * 0.15} className="h-full"><ProjectCard project={p} /></Reveal>)}
      </div>
    </div>
  </section>
);
