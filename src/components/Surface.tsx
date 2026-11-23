import type { CSSProperties } from "react";
import SpotlightCard, {
  type SpotlightCardProps,
} from "./reactbits/SpotlightCard";

/**
 * The site's card surface: React Bits SpotlightCard tuned to the light theme,
 * with an emerald spotlight and slate-tinted shadow.
 */
export default function Surface({ style, ...props }: SpotlightCardProps) {
  return (
    <SpotlightCard
      theme="light"
      spotlightColor="#10b981"
      intensity={0.55}
      borderGlow={0.9}
      spotlightSize={340}
      proximity={60}
      style={
        {
          "--spotlight-card-border": "rgba(15, 23, 42, 0.08)",
          "--spotlight-card-shadow":
            "0 1px 2px rgba(15, 23, 42, 0.04), 0 18px 40px -24px rgba(15, 23, 42, 0.22)",
          ...style,
        } as CSSProperties
      }
      {...props}
    />
  );
}
