import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

type Elevation = "card" | "raised" | "flat";

const elevations: Record<Elevation, string> = {
  card: "rounded-[20px] border border-line bg-raised p-5 shadow-card",
  raised: "rounded-[24px] border border-line bg-raised p-5 shadow-raised",
  flat: "rounded-[20px] border border-line bg-raised p-5",
};

export function cardClasses(elevation: Elevation = "card"): string {
  return elevations[elevation];
}

type CardProps = ComponentProps<"div"> & { elevation?: Elevation };

/** White panel. `raised` is the prototype's hero/search panel; `card` the everyday tile. */
export function Card({ elevation = "card", className, ...rest }: CardProps) {
  return <div className={cn(cardClasses(elevation), className)} {...rest} />;
}

/** Soft rose panel used for calls to action ("Become a donor", "Repeat request"). */
export function TintCard({ className, ...rest }: ComponentProps<"div">) {
  return <div className={cn("rounded-[20px] border border-blush bg-brand-soft p-5", className)} {...rest} />;
}

/** Dark ink band (stats, campaigns, call state). */
export function NightCard({ className, ...rest }: ComponentProps<"div">) {
  return <div className={cn("rounded-[32px] bg-ink p-6 text-white", className)} {...rest} />;
}
