import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

type Elevation = "card" | "raised" | "flat";

const elevations: Record<Elevation, string> = {
  card: "rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-xs",
  raised: "rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-lg",
  flat: "rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6",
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
  return <div className={cn("urgent-blush-card rounded-2xl border border-[#F2CFD5] p-5 sm:p-6", className)} {...rest} />;
}

/** Dark ink band (stats, campaigns, call state). */
export function NightCard({ className, ...rest }: ComponentProps<"div">) {
  return <div className={cn("rounded-2xl bg-[#161B26] p-6 text-white", className)} {...rest} />;
}
