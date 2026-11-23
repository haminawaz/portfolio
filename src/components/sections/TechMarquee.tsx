import LogoLoop, { type LogoItem } from "../reactbits/LogoLoop";

export default function TechMarquee({ technologies }: { technologies: string[] }) {
  const logos: LogoItem[] = technologies.map((name) => ({
    title: name,
    node: (
      <span className="flex items-center gap-3 font-semibold tracking-tight text-slate-400 transition-colors duration-300 hover:text-slate-900">
        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald-500/70" />
        {name}
      </span>
    ),
  }));

  return (
    <div className="border-y border-slate-200/70 bg-white/60 py-7">
      <LogoLoop
        logos={logos}
        speed={36}
        gap={52}
        logoHeight={20}
        pauseOnHover
        fadeOut
        fadeOutColor="#ffffff"
        ariaLabel="Technologies I work with"
      />
    </div>
  );
}
