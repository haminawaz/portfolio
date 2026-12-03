import { cn } from "@/lib/utils";

/** The site logo (public/logo.svg), used in the navbar and footer. The favicon is the same mark. */
export default function BrandMark({ className }: { className?: string }) {
  return (
    <img
      src="/logo.svg"
      alt=""
      width={48}
      height={32}
      draggable={false}
      className={cn("block h-8 w-auto", className)}
    />
  );
}
