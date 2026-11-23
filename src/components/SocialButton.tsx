import { GithubIcon, LinkedinIcon, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import Magnet from "./reactbits/Magnet";

export interface SocialLink {
  platform: string;
  url: string;
}

export const SOCIAL_META: Record<string, { label: string; icon: LucideIcon }> = {
  github: { label: "GitHub", icon: GithubIcon },
  linkedin: { label: "LinkedIn", icon: LinkedinIcon },
};

/** Last path segment of a profile URL, e.g. "haminawaz". */
export function socialHandle(url: string) {
  try {
    return new URL(url).pathname.split("/").filter(Boolean).pop() ?? url;
  } catch {
    return url;
  }
}

interface SocialButtonProps extends SocialLink {
  variant?: "outline" | "solid";
  className?: string;
}

export default function SocialButton({
  platform,
  url,
  variant = "outline",
  className,
}: SocialButtonProps) {
  const meta = SOCIAL_META[platform];
  if (!meta) return null;
  const Icon = meta.icon;

  return (
    <Magnet padding={30} magnetStrength={3}>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={meta.label}
        className={cn(
          "grid h-11 w-11 place-items-center rounded-full transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2",
          variant === "outline"
            ? "border border-slate-200 bg-white/80 text-foreground backdrop-blur hover:border-emerald-500 hover:bg-emerald-500 hover:text-white"
            : "bg-emerald-500 text-white hover:bg-emerald-600",
          className,
        )}
      >
        <Icon className="h-[18px] w-[18px]" />
      </a>
    </Magnet>
  );
}
