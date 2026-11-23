import AnimatedContent from "../reactbits/AnimatedContent";
import ExperienceCard from "../ExperienceCard";
import SectionHeading from "../SectionHeading";

interface ExperienceItem {
  title: string;
  company: string;
  period: string;
  description: string;
}

export default function Experience({ experience }: { experience: ExperienceItem[] }) {
  return (
    <section id="experience" className="border-y border-slate-200/70 bg-muted/40 py-24 md:py-32">
      <div className="container grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <SectionHeading
          index="02"
          eyebrow="Experience"
          className="lg:sticky lg:top-28 lg:self-start"
          title={
            <>
              Professional <span className="text-emerald-500">Journey</span>
            </>
          }
          description="A timeline of impactful roles and achievements in software development"
        />

        <ol className="relative space-y-6 before:absolute before:bottom-4 before:left-[11px] before:top-4 before:w-px before:bg-gradient-to-b before:from-emerald-500/60 before:via-slate-200 before:to-transparent">
          {experience.map((exp, index) => (
            <li key={`${exp.company}-${exp.period}`} className="relative pl-10">
              <span
                aria-hidden="true"
                className="absolute left-0 top-9 grid h-6 w-6 place-items-center rounded-full bg-white ring-1 ring-slate-200"
              >
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              <AnimatedContent distance={32} delay={index * 0.08}>
                <ExperienceCard
                  title={exp.title}
                  company={exp.company}
                  period={exp.period}
                  description={exp.description}
                />
              </AnimatedContent>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
