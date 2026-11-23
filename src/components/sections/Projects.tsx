import { ArrowUpRight, ExternalLink } from "lucide-react";
import AnimatedContent from "../reactbits/AnimatedContent";
import Magnet from "../reactbits/Magnet";
import SectionHeading from "../SectionHeading";
import Surface from "../Surface";

interface Project {
  title: string;
  description: string;
  technologies: string[];
  link: string;
  image: string;
}

const VISIBLE_TAGS = 5;

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const shown = project.technologies.slice(0, VISIBLE_TAGS);
  const hidden = project.technologies.slice(VISIBLE_TAGS);

  return (
    <a
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      className="group block h-full rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-4"
    >
      <Surface className="flex h-full flex-col p-0">
        <div className="relative m-2 aspect-[16/10] overflow-hidden rounded-[1.15rem] bg-slate-100">
          <img
            src={project.image}
            alt={`${project.title} website preview`}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] motion-reduce:transition-none"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/45 via-slate-900/0 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <span className="absolute right-4 top-4 inline-flex translate-y-1 items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-2 text-sm font-semibold text-foreground opacity-0 shadow-soft backdrop-blur transition-[opacity,transform] duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            Visit <ExternalLink className="h-3.5 w-3.5" />
          </span>
        </div>

        <div className="flex flex-1 flex-col px-6 pb-7 pt-5 md:px-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="font-mono text-xs text-muted-foreground">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 text-xl font-semibold tracking-tight text-foreground transition-colors duration-200 group-hover:text-emerald-600 md:text-2xl">
                {project.title}
              </h3>
            </div>
            <span
              aria-hidden="true"
              className="mt-1 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-slate-200 text-foreground transition-colors duration-200 group-hover:border-emerald-500 group-hover:bg-emerald-500 group-hover:text-white"
            >
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-px group-hover:translate-x-px" />
            </span>
          </div>

          <p className="mt-3 line-clamp-3 text-[15px] leading-relaxed text-muted-foreground">
            {project.description}
          </p>

          <ul className="mt-auto flex flex-wrap gap-2 pt-6">
            {shown.map((tech) => (
              <li
                key={tech}
                className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600"
              >
                {tech}
              </li>
            ))}
            {hidden.length > 0 && (
              <li
                title={hidden.join(", ")}
                className="rounded-md border border-dashed border-slate-200 px-2.5 py-1 text-xs font-medium text-muted-foreground"
              >
                +{hidden.length} more
              </li>
            )}
          </ul>
        </div>
      </Surface>
    </a>
  );
}

export default function Projects({
  projects,
  moreProjectsUrl,
}: {
  projects: Project[];
  moreProjectsUrl?: string;
}) {
  return (
    <section id="portfolio" className="py-24 md:py-32">
      <div className="container">
        <SectionHeading
          index="03"
          eyebrow="Portfolio"
          title={
            <>
              Featured <span className="text-emerald-500">Projects</span>
            </>
          }
          description="A collection of full-stack applications showcasing expertise in modern web technologies and scalable architecture."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <AnimatedContent key={project.title} distance={40} delay={(index % 2) * 0.08} className="h-full">
              <ProjectCard project={project} index={index} />
            </AnimatedContent>
          ))}
        </div>

        {moreProjectsUrl && (
          <AnimatedContent distance={20} className="mt-14 flex justify-center">
            <Magnet padding={60} magnetStrength={5}>
              <a
                href={moreProjectsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-emerald-500 px-7 text-[15px] font-semibold text-white shadow-brand transition-colors duration-200 hover:bg-emerald-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 active:scale-[0.98]"
              >
                View More Projects
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-px group-hover:translate-x-px" />
              </a>
            </Magnet>
          </AnimatedContent>
        )}
      </div>
    </section>
  );
}
