import { cn } from "@/lib/utils";

/** The "D" logo tile used in the navbar, footer and favicon. */
export default function BrandMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid h-8 w-8 place-items-center rounded-lg bg-emerald-500 text-lg font-bold leading-none text-white shadow-brand",
        className,
      )}
    >
      D
    </span>
  );
}
