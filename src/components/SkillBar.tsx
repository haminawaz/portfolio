"use client";

import { useRef } from "react";
import { useInView } from "motion/react";
import CountUp from "./reactbits/CountUp";

interface SkillBarProps {
  name: string;
  percentage: number;
}

export default function SkillBar({ name, percentage }: SkillBarProps) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });

  return (
    <li ref={ref}>
      <div className="mb-2.5 flex items-baseline justify-between gap-4">
        <span className="text-[15px] font-medium text-foreground">{name}</span>
        <CountUp
          to={percentage}
          suffix="%"
          duration={1.4}
          startWhen={inView}
          className="font-mono text-sm text-emerald-600"
        />
      </div>
      <div
        role="progressbar"
        aria-label={`${name} proficiency`}
        aria-valuenow={percentage}
        aria-valuemin={0}
        aria-valuemax={100}
        className="h-2 w-full overflow-hidden rounded-full bg-slate-100"
      >
        <div
          className="h-full w-full rounded-full bg-gradient-to-r from-emerald-500 to-emerald-600 transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
          style={{ transform: `translateX(-${inView ? 100 - percentage : 100}%)` }}
        />
      </div>
    </li>
  );
}
