import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import AnimatedContent from "./reactbits/AnimatedContent";

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: string;
  className?: string;
}

export default function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  className,
}: SectionHeadingProps) {
  return (
    <AnimatedContent distance={28} duration={0.9} className={cn("max-w-2xl", className)}>
      <p className="mb-5 flex items-center gap-3 font-mono text-[13px] text-emerald-600">
        <span>{index}</span>
        <span aria-hidden="true" className="h-px w-8 bg-emerald-500/40" />
        <span>{eyebrow}</span>
      </p>
      <h2 className="text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-foreground md:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
          {description}
        </p>
      )}
    </AnimatedContent>
  );
}
