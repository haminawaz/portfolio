import { Code2, Database, GitBranch, Server, type LucideIcon } from "lucide-react";
import AnimatedContent from "../reactbits/AnimatedContent";
import SectionHeading from "../SectionHeading";
import SkillBar from "../SkillBar";
import Surface from "../Surface";

interface Skill {
  name: string;
  percentage: number;
}

type SkillGroups = Record<"frontend" | "backend" | "database" | "devops", Skill[]>;

const CATEGORIES: { key: keyof SkillGroups; label: string; icon: LucideIcon }[] = [
  { key: "frontend", label: "Frontend", icon: Code2 },
  { key: "backend", label: "Backend", icon: Server },
  { key: "database", label: "Database", icon: Database },
  { key: "devops", label: "DevOps", icon: GitBranch },
];

export default function Skills({ skills }: { skills: SkillGroups }) {
  return (
    <section id="skills" className="py-24 md:py-32">
      <div className="container">
        <SectionHeading
          index="01"
          eyebrow="Skills"
          title={
            <>
              My <span className="text-emerald-500">Tech Stack</span>
            </>
          }
          description="Expertise across modern web technologies and cloud infrastructure"
        />

        <AnimatedContent stagger={0.1} distance={40} className="mt-14 grid gap-5 md:grid-cols-2">
          {CATEGORIES.map(({ key, label, icon: Icon }) => {
            const list = skills[key];
            return (
              <Surface key={key} className="p-7 md:p-8">
                <div className="mb-7 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-500/10 text-emerald-600 ring-1 ring-inset ring-emerald-500/15">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="text-xl font-semibold tracking-tight text-foreground">{label}</h3>
                  </div>
                  <span className="font-mono text-xs text-muted-foreground">
                    {String(list.length).padStart(2, "0")} skills
                  </span>
                </div>
                <ul className="space-y-5">
                  {list.map((skill) => (
                    <SkillBar key={skill.name} name={skill.name} percentage={skill.percentage} />
                  ))}
                </ul>
              </Surface>
            );
          })}
        </AnimatedContent>
      </div>
    </section>
  );
}
