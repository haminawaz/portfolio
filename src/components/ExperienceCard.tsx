import { Briefcase, Calendar } from "lucide-react";
import Surface from "./Surface";

interface ExperienceCardProps {
  title: string;
  company: string;
  period: string;
  description: string;
}

export default function ExperienceCard({
  title,
  company,
  period,
  description,
}: ExperienceCardProps) {
  return (
    <Surface className="group p-7 md:p-9">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-4">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-emerald-500/10 text-emerald-600 ring-1 ring-inset ring-emerald-500/15 transition-colors duration-300 group-hover:bg-emerald-500 group-hover:text-white">
            <Briefcase className="h-5 w-5" />
          </span>
          <div>
            <h3 className="text-xl font-semibold tracking-tight text-foreground md:text-2xl">
              {title}
            </h3>
            <p className="mt-1 font-medium text-emerald-600">{company}</p>
          </div>
        </div>
        <span className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 font-mono text-xs text-muted-foreground">
          <Calendar className="h-3.5 w-3.5" />
          {period}
        </span>
      </div>
      <p className="mt-6 max-w-[65ch] leading-relaxed text-muted-foreground">
        {description}
      </p>
    </Surface>
  );
}
